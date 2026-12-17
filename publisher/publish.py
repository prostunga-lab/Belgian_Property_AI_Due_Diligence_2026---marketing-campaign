#!/usr/bin/env python3
"""Publie sur Instagram et Facebook les contenus arrivés à échéance.

Lit les fichiers programmation/AAAA-MM-JJ.json, publie via l'API Graph de Meta
chaque élément dont l'heure est passée et qui n'est pas encore dans
programmation/etat.json, puis enregistre le résultat dans ce fichier d'état.

Variables d'environnement :
  META_PAGE_TOKEN   jeton d'accès de la page (secret GitHub)
  META_PAGE_ID      identifiant de la page Facebook
  META_IG_USER_ID   identifiant du compte Instagram professionnel
  GRAPH_API_VERSION version de l'API (défaut : v23.0)
  DRY_RUN=1         n'appelle pas Meta, affiche seulement ce qui serait publié
  MAX_RETARD_MIN    retard maximal toléré en minutes (défaut : 240) ; au-delà,
                    l'élément est marqué « trop_tard » et n'est pas publié

Usage :
  python3 publisher/publish.py            publie ce qui est dû
  python3 publisher/publish.py --check    vérifie le jeton, la page et le compte Instagram
  python3 publisher/publish.py --valider  vérifie la syntaxe des fichiers de programmation
"""
import datetime as dt
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo

RACINE = Path(__file__).resolve().parent.parent
DOSSIER = RACINE / "programmation"
ETAT = DOSSIER / "etat.json"
TZ = ZoneInfo("Europe/Brussels")
RESEAUX = {"instagram", "facebook"}
TYPES = {"POST", "STORY"}


class ErreurMeta(Exception):
    pass


_JETON_PAGE = None


def jeton():
    """Jeton de page. Si le secret est un jeton d'utilisateur système, on en déduit le jeton de la page."""
    global _JETON_PAGE
    if _JETON_PAGE is None:
        _JETON_PAGE = os.environ["META_PAGE_TOKEN"]
        try:
            r = graph("GET", os.environ["META_PAGE_ID"], {"fields": "access_token"})
            _JETON_PAGE = r.get("access_token") or _JETON_PAGE
        except ErreurMeta:
            pass
    return _JETON_PAGE


def graph(methode, chemin, params=None):
    version = os.environ.get("GRAPH_API_VERSION") or "v23.0"
    params = dict(params or {})
    params["access_token"] = _JETON_PAGE or os.environ["META_PAGE_TOKEN"]
    url = f"https://graph.facebook.com/{version}/{chemin}"
    donnees = urllib.parse.urlencode(params).encode()
    if methode == "GET":
        req = urllib.request.Request(url + "?" + donnees.decode())
    else:
        req = urllib.request.Request(url, data=donnees, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        corps = e.read().decode(errors="replace")
        try:
            msg = json.loads(corps)["error"]["message"]
        except Exception:
            msg = corps[:300]
        raise ErreurMeta(f"HTTP {e.code} sur {chemin} : {msg}") from None


def attendre_conteneur(conteneur_id, essais=20):
    for _ in range(essais):
        statut = graph("GET", conteneur_id, {"fields": "status_code"}).get("status_code")
        if statut == "FINISHED":
            return
        if statut in ("ERROR", "EXPIRED"):
            raise ErreurMeta(f"conteneur Instagram {conteneur_id} : {statut}")
        time.sleep(5)
    raise ErreurMeta(f"conteneur Instagram {conteneur_id} pas prêt après {essais * 5} s")


def publier_instagram(el):
    ig = os.environ["META_IG_USER_ID"]
    p = {"image_url": el["image"]}
    if el["type"] == "STORY":
        p["media_type"] = "STORIES"
    else:
        p["caption"] = el.get("texte", "")
        if el.get("alt"):
            p["alt_text"] = el["alt"]
    conteneur = graph("POST", f"{ig}/media", p)["id"]
    attendre_conteneur(conteneur)
    return graph("POST", f"{ig}/media_publish", {"creation_id": conteneur})["id"]


def publier_facebook(el):
    page = os.environ["META_PAGE_ID"]
    if el["type"] == "STORY":
        photo = graph("POST", f"{page}/photos", {"url": el["image"], "published": "false"})["id"]
        r = graph("POST", f"{page}/photo_stories", {"photo_id": photo})
        return r.get("post_id") or r.get("id") or photo
    r = graph("POST", f"{page}/photos", {"url": el["image"], "message": el.get("texte", "")})
    return r.get("post_id") or r["id"]


def charger_elements():
    elements, erreurs = [], []
    for f in sorted(DOSSIER.glob("20??-??-??.json")):
        try:
            liste = json.loads(f.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            erreurs.append(f"{f.name} : JSON invalide ({e})")
            continue
        for i, el in enumerate(liste):
            ou = f"{f.name}[{i}]"
            for cle in ("id", "heure", "reseau", "type", "image"):
                if not el.get(cle):
                    erreurs.append(f"{ou} : champ « {cle} » manquant")
            if el.get("reseau") not in RESEAUX:
                erreurs.append(f"{ou} : réseau inconnu {el.get('reseau')!r}")
            if el.get("type") not in TYPES:
                erreurs.append(f"{ou} : type inconnu {el.get('type')!r}")
            if el.get("type") == "POST" and not el.get("texte"):
                erreurs.append(f"{ou} : un POST doit avoir un texte")
            try:
                quand = dt.datetime.fromisoformat(f"{f.stem}T{el['heure']}").replace(tzinfo=TZ)
            except Exception:
                erreurs.append(f"{ou} : heure invalide {el.get('heure')!r} (format HH:MM)")
                continue
            el = dict(el, quand=quand, cle=f"{f.stem}/{el['id']}/{el['reseau']}")
            elements.append(el)
    cles = [e["cle"] for e in elements]
    for c in {c for c in cles if cles.count(c) > 1}:
        erreurs.append(f"doublon : {c}")
    return elements, erreurs


def lire_etat():
    if ETAT.exists():
        return json.loads(ETAT.read_text(encoding="utf-8"))
    return {}


def ecrire_etat(etat):
    ETAT.write_text(json.dumps(etat, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")


def check():
    jeton()
    page = graph("GET", os.environ["META_PAGE_ID"], {"fields": "name,instagram_business_account{id,username}"})
    print(f"Page Facebook : {page.get('name')} ({page.get('id')})")
    ig = page.get("instagram_business_account")
    if not ig:
        print("Aucun compte Instagram professionnel relié à cette page.")
        return 1
    print(f"Compte Instagram relié : @{ig.get('username')} ({ig['id']})")
    attendu = os.environ.get("META_IG_USER_ID")
    if attendu and attendu != ig["id"]:
        print(f"Attention : META_IG_USER_ID vaut {attendu}, différent du compte relié.")
        return 1
    return 0


def main(argv):
    elements, erreurs = charger_elements()
    if erreurs:
        print("Erreurs dans la programmation :")
        for e in erreurs:
            print(" -", e)
        return 1
    if "--valider" in argv:
        print(f"{len(elements)} éléments valides.")
        return 0
    if "--check" in argv:
        return check()

    dry = os.environ.get("DRY_RUN") == "1"
    if not dry:
        jeton()
    retard_max = dt.timedelta(minutes=int(os.environ.get("MAX_RETARD_MIN") or 240))
    maintenant = dt.datetime.now(TZ)
    etat = lire_etat()
    echecs = 0
    for el in sorted(elements, key=lambda e: e["quand"]):
        if el["cle"] in etat and etat[el["cle"]].get("statut") in ("publie", "trop_tard"):
            continue
        if el["quand"] > maintenant:
            continue
        horodatage = maintenant.isoformat(timespec="seconds")
        if maintenant - el["quand"] > retard_max:
            print(f"TROP TARD  {el['cle']} (prévu {el['quand']:%d/%m %H:%M})")
            etat[el["cle"]] = {"statut": "trop_tard", "le": horodatage}
            continue
        if dry:
            print(f"À PUBLIER  {el['cle']} ({el['type']}, prévu {el['quand']:%d/%m %H:%M})")
            continue
        essais = etat.get(el["cle"], {}).get("essais", 0) + 1
        if essais > 3:
            continue  # 3 échecs : on n'insiste plus, pour ne pas risquer un doublon
        try:
            fn = publier_instagram if el["reseau"] == "instagram" else publier_facebook
            ident = fn(el)
            print(f"PUBLIÉ     {el['cle']} -> {ident}")
            etat[el["cle"]] = {"statut": "publie", "id": ident, "le": horodatage}
        except (ErreurMeta, KeyError) as e:
            echecs += 1
            print(f"ÉCHEC      {el['cle']} (essai {essais}) : {e}")
            etat[el["cle"]] = {"statut": "echec", "erreur": str(e), "essais": essais, "le": horodatage}
        ecrire_etat(etat)
    if not dry:
        ecrire_etat(etat)
    return 1 if echecs else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

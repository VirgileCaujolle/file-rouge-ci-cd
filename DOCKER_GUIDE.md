# Guide Docker

## Lancer l'application

```bash
docker-compose up
```

L'application sera accessible sur :
- Backend : http://localhost:8000
- Frontend : http://localhost:3000
- API docs : http://localhost:8000/docs

## Lancer les tests

Backend :
```bash
docker build -f backend/Dockerfile.test -t backend-test backend/
docker run --rm backend-test
```

Frontend :
```bash
docker-compose run --rm frontend npm test -- --watchAll=false
```

## Linter

Backend :
```bash
docker run --rm -v $(pwd)/backend:/app -w /app python:3.11-slim sh -c "pip install flake8 && flake8 main.py test_main.py --max-line-length=120"
```

Frontend :
```bash
docker-compose run --rm frontend npm run build
```

## Arrêter les conteneurs

```bash
docker-compose down
```


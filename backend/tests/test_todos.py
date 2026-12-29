
import pytest

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from main import app, get_db
from database import Base


# Create a separate in-memory database for testing
TEST_DATABASE_URL = "sqlite://"

test_engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=test_engine,
)


@pytest.fixture
def client():
    Base.metadata.create_all(bind=test_engine)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=test_engine)


def test_get_todos(client):
    response = client.get("/todos")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_create_todo(client):
    response = client.post(
        "/todos",
        json={"title": "Learn Docker"}
    )

    assert response.status_code == 201

    data = response.json()

    assert data["title"] == "Learn Docker"
    assert data["completed"] is False
    assert "id" in data


def test_update_todo(client):
    create_response = client.post(
        "/todos",
        json={"title": "Learn FastAPI"}
    )

    todo_id = create_response.json()["id"]

    response = client.patch(
        f"/todos/{todo_id}",
        json={"completed": True}
    )

    assert response.status_code == 200
    assert response.json()["completed"] is True


def test_delete_todo(client):
    create_response = client.post(
        "/todos",
        json={"title": "Learn CI/CD"}
    )

    todo_id = create_response.json()["id"]

    response = client.delete(f"/todos/{todo_id}")

    assert response.status_code == 204

    get_response = client.get("/todos")

    assert all(
        todo["id"] != todo_id
        for todo in get_response.json()
    )


def test_update_nonexistent_todo(client):
    response = client.patch(
        "/todos/99999",
        json={"completed": True}
    )

    assert response.status_code == 404

def sample_application():
    return {
        "company_name": "Test Company",
        "job_title": "Software Developer",
        "location": "Tokyo",
        "salary_min": 4000000,
        "salary_max": 6000000,
        "japanese_level": "N3",
        "status": "saved",
    }


def test_health_check(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_get_empty_applications(client):
    response = client.get("/applications")

    assert response.status_code == 200
    assert response.json() == []


def test_create_application(client):
    response = client.post(
        "/applications",
        json=sample_application()
    )

    assert response.status_code == 201

    data = response.json()

    assert data["company_name"] == "Test Company"
    assert data["status"] == "saved"
    assert "id" in data


def test_get_application(client):
    created = client.post(
        "/applications",
        json=sample_application()
    )

    application_id = created.json()["id"]

    response = client.get(
        f"/applications/{application_id}"
    )

    assert response.status_code == 200
    assert response.json()["id"] == application_id


def test_update_application(client):
    payload = sample_application()

    created = client.post(
        "/applications",
        json=payload
    )

    application_id = created.json()["id"]

    payload["status"] = "interview"

    response = client.put(
        f"/applications/{application_id}",
        json=payload
    )

    assert response.status_code == 200
    assert response.json()["status"] == "interview"

    saved = client.get(f"/applications/{application_id}")
    assert saved.json()["status"] == "interview"


def test_delete_application(client):
    created = client.post(
        "/applications",
        json=sample_application()
    )

    application_id = created.json()["id"]

    response = client.delete(
        f"/applications/{application_id}"
    )

    assert response.status_code == 204

    response = client.get(
        f"/applications/{application_id}"
    )

    assert response.status_code == 404


def test_invalid_salary(client):
    payload = sample_application()

    payload["salary_min"] = 8000000
    payload["salary_max"] = 4000000

    response = client.post(
        "/applications",
        json=payload
    )

    assert response.status_code == 422


def test_invalid_status(client):
    payload = sample_application()

    payload["status"] = "unknown"

    response = client.post(
        "/applications",
        json=payload
    )

    assert response.status_code == 422

def test_search_applications(client):
    client.post(
        "/applications",
        json=sample_application()
    )

    response = client.get(
        "/applications?search=Company"
    )

    assert response.status_code == 200
    assert len(response.json()) == 1

    response = client.get(
        "/applications?search=Nonexistent"
    )

    assert response.status_code == 200
    assert response.json() == []
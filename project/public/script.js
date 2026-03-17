const owners = [];

document.getElementById('addOwner').addEventListener('click', () => {
    const input = document.getElementById('ownerInput');
    const name = input.value.trim();
    if (name) {
        owners.push(name);
        const li = document.createElement('li');
        li.textContent = name;
        document.getElementById('ownersList').appendChild(li);
        input.value = '';
    }
});

document.getElementById('carForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const body = {
        make: document.getElementById('make').value.trim(),
        model: document.getElementById('model').value.trim(),
        year: parseInt(document.getElementById('year').value),
    };

    if (owners.length > 0) {
        body.owners = [...owners];
    }

    try {
        const res = await fetch('/cars', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        const data = await res.json();

        if (res.ok) {
            document.getElementById('result').textContent =
                data.message + ': ' + JSON.stringify(data.car);
        } else {
            document.getElementById('result').textContent =
                'Ошибка: ' + JSON.stringify(data);
        }
    } catch (err) {
        document.getElementById('result').textContent = 'Ошибка: ' + err.message;
    }
});
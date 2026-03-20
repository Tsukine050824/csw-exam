async function callJson(url, options) {
	const res = await fetch(url, options);
	const text = await res.text();
	let data;
	try {
		data = text ? JSON.parse(text) : null;
	} catch {
		data = text;
	}
	return { ok: res.ok, status: res.status, data };
}

function getVal(id) {
	return document.getElementById(id).value;
}

function setResponse(result) {
	const pre = document.getElementById("response");
	pre.textContent = JSON.stringify(result.data ?? result, null, 2);
	if (!result.ok) {
		pre.style.borderColor = "#f00";
	} else {
		pre.style.borderColor = "#ddd";
	}
}

function renderEmployees(employees) {
	const container = document.getElementById("employeesTable");
	if (!employees || employees.length === 0) {
		container.innerHTML = "<p>No employees found.</p>";
		return;
	}

	let html = "<table><thead><tr><th>Id</th><th>Name</th><th>Salary</th></tr></thead><tbody>";
	for (const e of employees) {
		html += `<tr><td>${e.id}</td><td>${e.name}</td><td>${e.salary}</td></tr>`;
	}
	html += "</tbody></table>";
	container.innerHTML = html;
}

async function loadEmployees() {
	const result = await callJson("/ws/getEmployees", { method: "GET" });
	setResponse(result);
	if (result.ok) renderEmployees(result.data);
}

async function addEmployee() {
	const payload = {
		name: getVal("addName"),
		salary: Number(getVal("addSalary")),
	};

	const result = await callJson("/ws/addEmployees", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	setResponse(result);
	if (result.ok) await loadEmployees();
}

async function updateEmployee() {
	const payload = {
		id: Number(getVal("updId")),
		name: getVal("updName"),
		salary: Number(getVal("updSalary")),
	};

	const result = await callJson("/ws/updateEmployee", {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	setResponse(result);
	if (result.ok) await loadEmployees();
}

document.getElementById("btnLoad").addEventListener("click", loadEmployees);
document.getElementById("btnAdd").addEventListener("click", addEmployee);
document.getElementById("btnUpdate").addEventListener("click", updateEmployee);

// Load initial data on page open
loadEmployees().catch((e) => setResponse({ ok: false, data: String(e) }));


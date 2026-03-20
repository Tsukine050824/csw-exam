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

function renderEmployees(employees) {
	const container = document.getElementById("employeesTable");
	if (!container) return;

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
	if (!result.ok) {
		document.getElementById("employeesTable").innerHTML = "<p>Failed to load employees.</p>";
		return;
	}
	renderEmployees(result.data);
}

document.getElementById("btnLoad")?.addEventListener("click", loadEmployees);

// Load initial data when the page opens
loadEmployees().catch((e) => {
	const container = document.getElementById("employeesTable");
	if (!container) return;
	container.innerHTML = `<p>Error loading employees: ${String(e)}</p>`;
});


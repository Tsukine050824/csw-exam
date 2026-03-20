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

function showResponse(text) {
	const el = document.getElementById("response");
	if (!el) return;
	el.textContent = text;
	el.style.borderColor = "#dc2626";
}

document.getElementById("btnAdd")?.addEventListener("click", async () => {
	const salary = Number(getVal("addSalary"));
	if (Number.isNaN(salary) || salary < 0) {
		showResponse("Salary must be >= 0");
		return;
	}

	const payload = {
		name: getVal("addName"),
		salary,
	};

	const result = await callJson("/ws/addEmployees", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});

	if (result.ok) {
		window.location.href = "/";
		return;
	}

	const details = result.data?.details || result.data?.error || JSON.stringify(result.data);
	showResponse(String(details));
});


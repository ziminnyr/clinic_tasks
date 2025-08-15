document.addEventListener("click", (event) => {
  const id = event.target.dataset.id;
  if (event.target.dataset.type === "remove") {
    remove(id).then(() => {
      event.target.closest("li").remove();
    });
  } else if (event.target.dataset.type === "edit") {
    const li = event.target.closest("li");
    const span = li.querySelector("span");
    const newName = prompt("Введите новое наименование", span.textContent);
    newName
      ? edit(id, newName).then(() => {
          span.textContent = newName;
        })
      : null;
  }
});

async function edit(id, newName) {
  await fetch(`/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: newName }),
  });
}

async function remove(id) {
  await fetch(`/${id}`, { method: "DELETE" });
}

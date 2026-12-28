const tagList = document.querySelector(".tags");
const input = document.querySelector("#tag_input");
const tags = new Set();

const addTag = (text) => {
  if (tags.has(text)) return;
  tags.add(text);

  const tag = document.createElement("span");
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "×";
  removeButton.ariaLabel = `${text} 삭제`;
  removeButton.addEventListener("click", () => {
    tags.delete(text);
    tag.remove();
    input.focus();
  });

  tag.append(text, " ", removeButton, " ");
  tagList.append(tag);
};

input.addEventListener("input", () => {
  if (!input.value.endsWith(" ")) return;
  input.value.split(" ").filter(Boolean).forEach(addTag);
  input.value = "";
});

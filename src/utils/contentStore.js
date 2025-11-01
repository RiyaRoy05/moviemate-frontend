let contents = [
];

export function getContents() {
  return contents;
}

export function addContent(newContent) {
  newContent.id = Date.now();
  contents.push(newContent);
}

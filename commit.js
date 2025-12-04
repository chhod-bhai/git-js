export function Commit(id, parent, message) {
  this.id = id;
  this.message = message;
  this.parent = parent;
}

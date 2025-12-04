import Branch from "./branch";
import { Commit } from "./commit";

export default function Git(name) {
  this.name = name;
  this.lastCommitId = -1;
  var master = new Branch("master", null);
  this.HEAD = master;
  this.branches = {
    master,
  };
}

Git.prototype.commit = function (message) {
  var commit = new Commit(++this.lastCommitId, this.HEAD.commit, message);
  this.HEAD.commit = commit;
  return commit;
};

Git.prototype.log = function () {
  let history = [];
  let current = this.HEAD.commit;
  while (current != null) {
    history.push(current);
    current = current.parent;
  }
  return history;
};

Git.prototype.checkout = function (branchName) {
  if (!this.branches[branchName]) {
    this.branches[branchName] = new Branch(branchName, this.HEAD.commit);
  }
  this.HEAD = this.branches[branchName];
  return this;
};

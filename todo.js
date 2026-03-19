class TodoList {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  addTodo(title) {
    if (!title || title.trim() === '') {
      throw new Error("Le titre ne peut pas être vide");
    }
    const todo = {
      id: this.nextId++,
      title,
      completed: false
    };
    this.todos.push(todo);
    return todo;
  }

  completeTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new Error("Tâche non trouvée");
    }
    todo.completed = true;
    return todo;
  }

  deleteTodo(id) {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error("Tâche non trouvée");
    }
    this.todos.splice(index, 1);
  }

  updateTodo(id, newTitle) {
    if (!newTitle || newTitle.trim() === '') {
      throw new Error("Le titre ne peut pas être vide");
    }
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new Error("Tâche non trouvée");
    }
    todo.title = newTitle;
    return todo;
  }

  getCompletedTodos() {
    return this.todos.filter(t => t.completed);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TodoList;
} else {
  window.TodoList = TodoList;
}

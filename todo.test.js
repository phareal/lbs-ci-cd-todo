const TodoList = require('./todo');

describe('TodoList', () => {
  let todoList;

  beforeEach(() => {
    todoList = new TodoList();
  });

  // Test addTodo
  test('devrait ajouter une tâche', () => {
    // Arrange
    const title = 'Acheter du pain';

    // Act
    const todo = todoList.addTodo(title);

    // Assert
    expect(todo.title).toBe(title);
    expect(todo.completed).toBe(false);
    expect(todoList.todos.length).toBe(1);
    expect(todo.id).toBeDefined();
  });

  test('devrait lever une erreur si le titre est vide', () => {
    // Arrange
    const emptyTitle = '   ';

    // Act & Assert
    expect(() => {
      todoList.addTodo(emptyTitle);
    }).toThrow("Le titre ne peut pas être vide");
  });

  // Test completeTodo
  test('devrait compléter une tâche', () => {
    // Arrange
    const todo = todoList.addTodo('Faire le ménage');

    // Act
    todoList.completeTodo(todo.id);

    // Assert
    const updatedTodo = todoList.todos.find(t => t.id === todo.id);
    expect(updatedTodo.completed).toBe(true);
  });

  test("devrait lever une erreur lors de la complétion d'une tâche inexistante", () => {
    // Arrange
    const invalidId = 999;

    // Act & Assert
    expect(() => {
      todoList.completeTodo(invalidId);
    }).toThrow("Tâche non trouvée");
  });

  // Test deleteTodo
  test('devrait supprimer une tâche', () => {
    // Arrange
    const todo = todoList.addTodo('Lire un livre');

    // Act
    todoList.deleteTodo(todo.id);

    // Assert
    expect(todoList.todos.length).toBe(0);
  });

  test("devrait lever une erreur lors de la suppression d'une tâche inexistante", () => {
    // Arrange
    const invalidId = 999;

    // Act & Assert
    expect(() => {
      todoList.deleteTodo(invalidId);
    }).toThrow("Tâche non trouvée");
  });

});

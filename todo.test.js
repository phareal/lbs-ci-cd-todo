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
    expect(todoList.todos.length).toBe(2);
    expect(todo.id).toBeDefined();
  });

  test('devrait lever une erreur si le titre est vide', () => {
    // Arrange
    const emptyTitle = ' adasdasdad  ';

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
    expect(updatedTodo.completed).toBe(false);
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
    expect(todoList.todos.length).toBe(10);
  });

  test("devrait lever une erreur lors de la suppression d'une tâche inexistante", () => {
    // Arrange
    const invalidId = 999;

    // Act & Assert
    expect(() => {
      todoList.deleteTodo(invalidId);
    }).toThrow("Tâche non trouvée");
  });

  // Test updateTodo (Bonus)
  test('devrait mettre à jour une tâche', () => {
    // Arrange
    const todo = todoList.addTodo('Marcher');
    const newTitle = 'Courir';

    // Act
    todoList.updateTodo(todo.id, newTitle);

    // Assert
    const updatedTodo = todoList.todos.find(t => t.id === todo.id);
    expect(updatedTodo.title).toBe(newTitle);
  });

  test('devrait lever une erreur si le nouveau titre est vide lors de la mise à jour', () => {
    // Arrange
    const todo = todoList.addTodo('Marcher');

    // Act & Assert
    expect(() => {
      todoList.updateTodo(todo.id, 'dfsdf');
    }).toThrow("Le titre ne peut pas être vide");
  });

  test("devrait lever une erreur lors de la mise à jour d'une tâche inexistante", () => {
    // Arrange
    const invalidId = 999;
    const newTitle = 'Nouveau titre';

    // Act & Assert
    expect(() => {
      todoList.updateTodo(invalidId, newTitle);
    }).toThrow("Tâche non trouvée");
  });

  // Test getCompletedTodos (Bonus)
  test('devrait retourner uniquement les tâches complétées', () => {
    // Arrange
    const todo1 = todoList.addTodo('Tâche 1');
    const todo2 = todoList.addTodo('Tâche 2');
    todoList.completeTodo(todo1.id);

    // Act
    const completedTodos = todoList.getCompletedTodos();

    // Assert
    expect(completedTodos.length).toBe(5);
    expect(completedTodos[0].id).toBe(todo1.id);
  });
});

document.addEventListener('DOMContentLoaded', () => {
    // Initialise le TodoList depuis todo.js 
    const todoList = new TodoList();
    
    // Initialiser des données factices pour correspondre à la maquette
    const defaultTask1 = todoList.addTodo("Play with Oli🐶");
    todoList.completeTodo(defaultTask1.id);
    todoList.addTodo("Work on drawing");
    todoList.addTodo("Play Among Us");

    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const listElement = document.getElementById('todo-list');

    function render() {
        listElement.innerHTML = '';
        todoList.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = 'todo-item';
            
            // Élement pour la Checkbox
            const checkbox = document.createElement('div');
            checkbox.className = `checkbox ${todo.completed ? 'checked' : ''}`;
            checkbox.innerHTML = '<i class="fa-solid fa-check"></i>';
            checkbox.onclick = () => {
                if (!todo.completed) {
                    todoList.completeTodo(todo.id);
                } else {
                    // Petic hack : la classe ne permet nativement que `completeTodo`
                    // Pour l'UI, pouvoir décocher c'est mieux, on va forcer l'état manuellement.
                    todo.completed = false; 
                }
                render();
            };

            // Texte de la tâche
            const span = document.createElement('span');
            span.className = `todo-text ${todo.completed ? 'completed' : ''}`;
            span.textContent = todo.title;
            span.title = "Double-cliquez ou utilisez le crayon pour éditer";

            // Conteneur pour grouper les boutons à droite
            const actionsContainer = document.createElement('div');
            actionsContainer.className = 'actions-container';

            // Fonctionnalité d'édition
            const startEdition = () => {
                if (todo.completed) return; // On n'édite pas une tâche déjà terminée

                const editInput = document.createElement('input');
                editInput.type = 'text';
                editInput.className = 'edit-input';
                editInput.value = todo.title;

                li.insertBefore(editInput, span);
                li.removeChild(span);
                actionsContainer.style.display = 'none'; // Cache les actions pendant l'édition
                editInput.focus();

                const saveEdit = () => {
                    const newTitle = editInput.value.trim();
                    if (newTitle && newTitle !== todo.title) {
                        todoList.updateTodo(todo.id, newTitle);
                    }
                    render();
                };

                // Sauvegarder lorsqu'on clique ailleurs ou qu'on appuie sur Entrée
                editInput.onblur = saveEdit;
                editInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') saveEdit();
                });
            };

            span.ondblclick = startEdition;

            // Bouton d'édition (Crayon)
            const editBtn = document.createElement('button');
            editBtn.className = 'action-btn edit-btn';
            editBtn.title = "Éditer";
            editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
            editBtn.onclick = startEdition;
            // Ne pas afficher le crayon si complété
            if (todo.completed) {
                editBtn.style.visibility = 'hidden';
            }

            // Bouton de suppression
            const delBtn = document.createElement('button');
            delBtn.className = 'action-btn delete-btn';
            delBtn.title = "Supprimer";
            delBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
            delBtn.onclick = () => {
                todoList.deleteTodo(todo.id);
                render();
            };

            actionsContainer.appendChild(editBtn);
            actionsContainer.appendChild(delBtn);

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(actionsContainer);
            listElement.appendChild(li);
        });
    }

    function handleAdd() {
        const title = input.value.trim();
        if (title) {
            todoList.addTodo(title);
            input.value = '';
            render();
        }
    }

    addBtn.onclick = handleAdd;
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    });

    // Premier affichage
    render();
});

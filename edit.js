document.addEventListener('DOMContentLoaded', () => {
    const edit_task = document.getElementById('edit-task');
    const edit_button = document.getElementById('edit-button');

    const task_id = sessionStorage.getItem('edit_task_id');
    const current_task = sessionStorage.getItem(task_id);

    edit_task.value = current_task;

    edit_button.addEventListener('click', () => {
        const input_task = edit_task.value;

        sessionStorage.setItem(task_id, input_task);
        sessionStorage.removeItem('edit_task_id');

        window.location.href = 'todo.html';
    });
    
});
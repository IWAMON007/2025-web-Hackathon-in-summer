document.addEventListener('DOMContentLoaded', () => {
    const save_button = document.getElementById('save-button');
    const task_list = document.getElementById('task-list');

    //タスクの管理用
    let task_count = 1;

    //タスクの保存
    save_button.addEventListener('click', () => {
        const input_task = document.getElementById('input-task');
        const task = document.createElement('li');

        //ブラウザのセッションストレージに保存
        sessionStorage.setItem(task_count, input_task.value);

        task.textContent = input_task.value
        task_list.append(task);

        input_task.value = "";
        task_count++;
    });

});

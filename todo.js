document.addEventListener('DOMContentLoaded', () => {
    const save_button = document.getElementById('save-button');
    const task_list = document.getElementById('task-list');

    //タスクの管理用
    let task_count = 1;

    //タスクの保存
    save_button.addEventListener('click', () => {
        const input_task = document.getElementById('input-task');
        const task = document.createElement('li');

        //削除ボタン
        const delete_button = document.createElement('p');
        delete_button.setAttribute('id', task_count);
        delete_button.setAttribute('class', "delete");

        //ブラウザのセッションストレージに保存
        sessionStorage.setItem(task_count, input_task.value);

        task.textContent = input_task.value;
        delete_button.textContent = "削除";

        task_list.append(task);
        task_list.append(delete_button);

        input_task.value = "";
        task_count++;
    });

});

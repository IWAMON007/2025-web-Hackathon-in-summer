document.addEventListener('DOMContentLoaded', () => {
    const save_button = document.getElementById('save-button');
    const task_list = document.getElementById('task-list');

    //タスクの管理用
    let task_id = 1;
    
    //タスクの保存
    save_button.addEventListener('click', () => {
        const input_task = document.getElementById('input-task');
        const task = document.createElement('li');
        task.setAttribute('id', `task-${task_id}`);

        //削除ボタン
        const delete_button = document.createElement('p');
        delete_button.setAttribute('id', task_id);
        delete_button.setAttribute('class', "delete");

        //削除機能
        delete_button.addEventListener('click', (event) => {
            //クリックされた要素のidを取得
            const delete_task_id = event.currentTarget.id;

            //セッションに保存したデータの削除
            sessionStorage.removeItem(delete_task_id);

            //選択したタスクの要素を削除
            document.getElementById(`task-${delete_task_id}`).remove();
            event.currentTarget.remove();
        });

        //ブラウザのセッションストレージに保存
        sessionStorage.setItem(task_id, input_task.value);

        task.textContent = input_task.value;
        delete_button.textContent = "削除";

        task_list.append(task);
        task_list.append(delete_button);

        input_task.value = "";
        task_id++;
    });
});

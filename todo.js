function indexTaskList(task_id_list) {
    const task_list = document.getElementById('task-list');

    for( let i=0; i<task_id_list.length; i++){
        //タスク
        const task = document.createElement('li');
        task.setAttribute('id', task_id_list[i]);
        task.textContent = sessionStorage.getItem(task_id_list[i]);

        //編集ボタン
        const edit_button = document.createElement('p');
        edit_button.setAttribute('id', `edit-${task_id_list[i]}`);
        edit_button.setAttribute('class', "edit");
        edit_button.textContent = "編集";

        //削除ボタン
        const delete_button = document.createElement('p');
        delete_button.setAttribute('id', `delete-${task_id_list[i]}`);
        delete_button.setAttribute('class', "delete");
        delete_button.textContent = "削除";

        //編集機能
        edit_button.addEventListener('click', (event) => {
            const edit_task_id = event.currentTarget.id;
            sessionStorage.setItem('edit_task_id', edit_task_id[5]);
            window.location.href = 'edit_todo.html';
        });

        //削除機能
        delete_button.addEventListener('click', (event) => {
            //クリックされた要素のidを取得
            const delete_task_id = event.currentTarget.id;
            //保存済みタスク
            let task_id_list = sessionStorage.getItem('task_id_list');
            sessionStorage.setItem('task_id_list', task_id_list.replace(task_id_list[i], ""));
            
            //セッションに保存したデータの削除
            sessionStorage.removeItem(task_id_list[i]);
            
            //選択したタスクの要素を削除
            document.getElementById(delete_task_id[7]).remove();
            document.getElementById(`edit-${delete_task_id[7]}`).remove();
            event.currentTarget.remove();
        });

        task_list.append(task);
        task_list.append(edit_button);
        task_list.append(delete_button);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const save_button = document.getElementById('save-button');
    const task_list = document.getElementById('task-list');
    
    //タスクの管理用
    
    let task_id = 1;
    if (sessionStorage.getItem('task_id_list') === null) {
        sessionStorage.setItem('task_id_list', '');
    } else {
        let current_task_id_list = sessionStorage.getItem('task_id_list');
        indexTaskList(current_task_id_list);
    }

    //タスクの保存
    save_button.addEventListener('click', () => {
        let current_task_id_list = sessionStorage.getItem('task_id_list');
        
        const input_task = document.getElementById('input-task');
        const task = document.createElement('li');
        task.setAttribute('id', `${task_id}`);
        
        //編集ボタン
        const edit_button = document.createElement('p');
        edit_button.setAttribute('id', `edit-${task_id}`);
        edit_button.setAttribute('class', "edit");
        edit_button.textContent = "編集";
        
        //削除ボタン
        const delete_button = document.createElement('p');
        delete_button.setAttribute('id', `delete-${task_id}`);
        delete_button.setAttribute('class', "delete");
        delete_button.textContent = "削除";

        //編集機能
        edit_button.addEventListener('click', (event) => {
            const edit_task_id = event.currentTarget.id;
            sessionStorage.setItem('edit_task_id', edit_task_id[5]);
            window.location.href = 'edit_todo.html';
        });

        //削除機能
        delete_button.addEventListener('click', (event) => {
            //クリックされた要素のidを取得
            const delete_task_id = event.currentTarget.id;
            //保存済みタスク
            let task_id_list = sessionStorage.getItem('task_id_list');
            sessionStorage.setItem('task_id_list', task_id_list.replace(delete_task_id[7], ""));
            
            //セッションに保存したデータの削除
            sessionStorage.removeItem(delete_task_id[7]);
            
            //選択したタスクの要素を削除
            document.getElementById(delete_task_id[7]).remove();
            document.getElementById(`edit-${delete_task_id[7]}`).remove();
            event.currentTarget.remove();
        });

        current_task_id_list = current_task_id_list + task_id;

        //ブラウザのセッションストレージに保存
        sessionStorage.setItem(task_id, input_task.value);
        sessionStorage.setItem('task_id_list', current_task_id_list);

        task.textContent = input_task.value;

        task_list.append(task);
        task_list.append(edit_button);
        task_list.append(delete_button);

        input_task.value = "";
        task_id++;
    });
});

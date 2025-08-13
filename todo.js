//一覧表示
//リロードすると、htmlがリセットされるため作成
function indexTaskList(task_id_list) {
    const task_list = document.getElementById('task-list');

    for( let i=0; i<task_id_list.length; i++){
        //タスク
        const task = document.createElement('li');
        task.setAttribute('id', task_id_list[i]);
        task.setAttribute('class', "task");
        task.textContent = sessionStorage.getItem(task_id_list[i]);

        //編集ボタン
        const edit_button = document.createElement('button');
        edit_button.setAttribute('id', `edit-${task_id_list[i]}`);
        edit_button.setAttribute('class', "edit");
        edit_button.textContent = "編集";

        //削除ボタン
        const delete_button = document.createElement('button');
        delete_button.setAttribute('id', `delete-${task_id_list[i]}`);
        delete_button.setAttribute('class', "delete");
        delete_button.textContent = "削除";

        //編集機能
        edit_button.addEventListener('click', (event) => {
            const edit_task = event.currentTarget.id.split("-");
            const edit_id = edit_task[1]
            sessionStorage.setItem('edit_task_id', edit_id);
            window.location.href = 'edit_todo.html';
        });

        //削除機能
        delete_button.addEventListener('click', (event) => {
            //クリックされた要素のidを取得
            const delete_task = event.currentTarget.id.split("-");
            const delete_task_id = parseInt(delete_task[1]);

            //保存済みタスク
            const current_task_id_list = getCurrentTaskIdList();
            const new_task_id_list = deleteTaskId(current_task_id_list, delete_task_id);
            sessionStorage.setItem('task_id_list', new_task_id_list);
            
            //セッションに保存したデータの削除
            sessionStorage.removeItem(delete_task_id);
            
            //選択したタスクの要素を削除
            document.getElementById(delete_task_id).remove();
            document.getElementById(`edit-${delete_task_id}`).remove();
            event.currentTarget.remove();
        });

        task.append(edit_button);
        task.append(delete_button);
        task_list.append(task);
    }
}

//配列でtask_idを取得
//セッションでは、文字列で保存されるため作成（一覧表示、削除機能で使用）
function getCurrentTaskIdList () {
    let current_task_id_list = sessionStorage.getItem('task_id_list');
    current_task_id_list = current_task_id_list.split(".");

    for (let i=0; i<current_task_id_list.length; i++) {
        current_task_id_list[i] = parseInt(current_task_id_list[i]);
    }

    return current_task_id_list;

}

//削除処理
function deleteTaskId(current_task_id_list, delete_id) {
    delete_task_id_list = current_task_id_list.filter((id) => id != delete_id);
    new_task_id_list = "";
    
    for (let i=0; i<delete_task_id_list.length; i++) {
        if (new_task_id_list === "") {
            new_task_id_list = delete_task_id_list[i];
        } else {
            new_task_id_list = new_task_id_list + "." + delete_task_id_list[i];
        }
    }

    return new_task_id_list;
}

document.addEventListener('DOMContentLoaded', () => {
    const save_button = document.getElementById('save-button');
    const task_list = document.getElementById('task-list');
    
    let task_id;

    //初回ロード時
    if (sessionStorage.getItem('task_id_list') === null) {
        sessionStorage.setItem('task_id_list', '');
        task_id = 1;
    //リロード時
    } else {
        task_id = parseInt(sessionStorage.getItem('next_task_id'));

        //配列でtask_idを取得
        let current_task_id_list = getCurrentTaskIdList();
        indexTaskList(current_task_id_list);
    }

    //タスクの保存
    save_button.addEventListener('click', () => {
        let current_task_id_list = sessionStorage.getItem('task_id_list');
        const input_task = document.getElementById('input-task');

        const task = document.createElement('li');
        task.setAttribute('id', `${task_id}`);
        task.setAttribute('class', "task");
        
        //編集ボタン
        const edit_button = document.createElement('button');
        edit_button.setAttribute('id', `edit-${task_id}`);
        edit_button.setAttribute('class', "edit");
        edit_button.textContent = "編集";
        
        //削除ボタン
        const delete_button = document.createElement('button');
        delete_button.setAttribute('id', `delete-${task_id}`);
        delete_button.setAttribute('class', "delete");
        delete_button.textContent = "削除";

        //編集機能
        edit_button.addEventListener('click', (event) => {
            const edit_task = event.currentTarget.id.split("-");
            const edit_id = edit_task[1]
            sessionStorage.setItem('edit_task_id', edit_id);
            window.location.href = 'edit_todo.html';
        });

        //削除機能
        delete_button.addEventListener('click', (event) => {
            //クリックされた要素のidを取得
            const delete_task = event.currentTarget.id.split("-");
            const delete_task_id = parseInt(delete_task[1]);

            const current_task_id_list = getCurrentTaskIdList();
            const new_task_id_list = deleteTaskId(current_task_id_list, delete_task_id);
            sessionStorage.setItem('task_id_list', new_task_id_list);
            
            //セッションデータの削除
            sessionStorage.removeItem(delete_task_id);
            
            //選択したタスクの要素を削除
            document.getElementById(delete_task_id).remove();
            document.getElementById(`edit-${delete_task_id}`).remove();
            event.currentTarget.remove();
        });
        
        if (current_task_id_list === "") {
            current_task_id_list = String(task_id);
        } else {
            current_task_id_list = current_task_id_list + "." + String(task_id);
        }

        //セッションストレージに保存
        sessionStorage.setItem(task_id, input_task.value);
        sessionStorage.setItem('task_id_list', current_task_id_list);

        if (input_task.value.trim() === "") {
            alert("タスクの入力は必須です。");
        } else {
            task.textContent = input_task.value;
            
            task.append(edit_button);
            task.append(delete_button);
            task_list.append(task);
            
            input_task.value = "";
            
            task_id++;
            sessionStorage.setItem('next_task_id', String(task_id));
        }
    });
});

import data from "../components/db/data.json"

export const Tasklist = () => {

    const {tasks} =data

    return (<ol>
        {tasks.map((task)=>
        (<li key={task.id}>{task.title}</li>)
    )}
    </ol>);
}


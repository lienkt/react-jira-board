import { Draggable } from "react-beautiful-dnd"

interface JiraItemProps {
  id: string,
  title: string,
  caption: string,
  index: number
}

function JiraItem({ id, title, caption, index }: JiraItemProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
           className="bg-white p-3 rounded-lg shadow"
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div>
            <p className="font-medium text-[18px]">{title}</p>
            <span className="text-xs text-slate-500">{caption}</span>
          </div>

          <div>
            <img 
              className="rounded-md my-4"
              src="https://flowbite.com/application-ui/demo/images/kanban/task-4-dark.png" 
              alt="attachment dark" 
            />
          </div>

          <div className="text-[#1F2837]">
            In _variables.scss on line 672 you define $table_variants. Each instance of "color-level" needs to be changed to "shift-color".
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default JiraItem
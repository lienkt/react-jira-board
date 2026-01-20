import { Draggable, Droppable } from 'react-beautiful-dnd';
import type { CardItem, ColumnItem } from "../../model";
import JiraItem from "./JiraItem"

interface JiraColumnProps {
  title: string,
  index: number,
  columnItem: ColumnItem,
  variant?: string,
  className?: string,
  cards: CardItem[]
}

function JiraColumn({ 
  title, 
  variant = 'backlog', 
  className = '',
  index,
  columnItem,
  cards
}: JiraColumnProps) {
  const defaultClass = 'rounded-xl p-4';

  const variantClasses: any = {
    'backlog': 'bg-slate-200',
    'inprocess': 'bg-blue-100',
    'review': 'bg-yellow-100',
    'done': 'bg-green-100'
  }

  return (
    <Draggable draggableId={columnItem.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <Droppable droppableId={columnItem.id} type="CARD" direction='vertical'>
            {(provided) => (
              <div
                ref={provided.innerRef}
                // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
                className={`${defaultClass} ${variantClasses[variant]} ${className} w-[450px]`}
                {...provided.droppableProps}
              >
                <div>
                  <div className='flex justify-between items-center mb-3 cursor-pointer' onClick={() => console.log('add')}>
                    <h2 className="font-semibold">{title}</h2>
                    <div>
                      <i className="fa-solid fa-plus"></i>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {cards.map((card, cardIndex) => (
                      <JiraItem 
                        key={card.id}
                        index={cardIndex}
                        id={card.id}
                        title={card.title}
                        caption={card.caption}
                      />
                    ))}
                  </div>
                </div>
                {provided.placeholder}
              </div>
            )}
          </Droppable>
         
        </div>
      )}
    </Draggable>
   
  )
}

export default JiraColumn
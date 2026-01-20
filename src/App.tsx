import { DragDropContext, Droppable, type DropResult } from 'react-beautiful-dnd';

import JiraColumn from "./components/molecules/JiraColumn"
import React from 'react';
import { dataBoard } from './data';
import type { Board, ColumnItem } from './model';
import AddListModal from './components/organisms/AddListModal';
import AddTaskModal from './components/organisms/AddTaskModal';

function App() {
  const [dataSource, setDataSource] = React.useState<Board>(dataBoard)

  const onDragEnd = (result: DropResult) => {
     console.log('onDragEnd', {
      result,
     })
    const { source, destination, type, draggableId } = result;

    if (!destination) return;

    const { index: sourceIndex, droppableId: sourceDroppableId } = source;
    const { index: destinationIndex, droppableId: destinationDroppableId } = destination;

    // COLUMN
    if (type === 'COLUMN') {
      setDataSource(prevState => {
        const newColumns = [...prevState.columns];
        newColumns.splice(sourceIndex, 1); // delete
        newColumns.splice(destinationIndex, 0, draggableId) // add item at specify position
        return {
          ...prevState,
          columns: newColumns
        }
      })
      return;
    };

    // CARD
    if (sourceDroppableId === destinationDroppableId) {
      // TODO: drag card in same list

      return;
    }

    // TODO: drag card in different list
  }

  console.log('dataSource: ', dataSource)
  
  return (
    <>
      <AddListModal />
      <AddTaskModal />
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Project: Jira Board (Tailwind)
          </h1>
          <p className="text-slate-500">Sprint 01 – Task Management</p>
        </div>
        <div>
          <button 
          type="button" 
          className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          onClick={() => console.log('add list')}
        >
          + Add List
         </button>
        </div>
      </header>

      <DragDropContext
        onDragEnd={onDragEnd}
      >
        <Droppable droppableId="all" type="COLUMN" direction='horizontal'>
          {(provided) => (
            <div
              ref={provided.innerRef}
              // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
              className="flex gap-4 overflow-x-scroll pb-4"
              {...provided.droppableProps}
            >
              {dataSource.columns.map((column, columnId) => {
                const columnItem: ColumnItem = (dataSource.list as any)[column];
                const cards = columnItem.cards.map(cardId => (dataSource.card as any)[cardId]);

                return (
                  <JiraColumn
                    key={columnItem.id} 
                    title={columnItem.title}
                    variant={columnItem.variant}
                    index={columnId}
                    columnItem={columnItem}
                    cards={cards}
                  />
                )
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </>
  )
}

export default App

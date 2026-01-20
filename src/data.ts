export const dataBoard = {
  columns: ['column1', 'column2', 'column3', 'column4', 'column5', 'column6'],
  list: {
    column1: {
      id: 'column1',
      title: '📥 Backlog',
      variant: 'backlog',
      description: '',
      caption: '',
      cards: ['card1-1', 'card1-2']
    },
    column2: {
      id: 'column2',
      title: '🚧 In Progress',
      variant: 'inprocess',
      description: '',
      caption: '',
      cards: ['card2-1']
    },
    column3: {
      id: 'column3',
      title: '🔍 Review',
      variant: 'review',
      description: '',
      caption: '',
      cards: []
    },
    column4: {
      id: 'column4',
      title: ' ✅ Done',
      variant: 'done',
      description: '',
      caption: '',
      cards: []
    },
    column5: {
      id: 'column5',
      title: 'Pending Review',
      variant: 'done',
      description: '',
      caption: '',
      cards: []
    },
    column6: {
      id: 'column6',
      title: 'Approved',
      variant: 'done',
      description: '',
      caption: '',
      cards: []
    }
  },
  card: {
    'card1-1': {
      id: 'card1-1',
      title: 'Design login UI',
      description: '',
      caption: '#FE-101',
    },
    'card1-2': {
      id: 'card1-2',
      title: 'Setup Tailwind config',
      description: '',
      caption: '#FE-102',
    },
    'card2-1': {
      id: 'card2-1',
      title: 'Design login UI',
      description: '',
      caption: '#FE-103',
    }
  }
}
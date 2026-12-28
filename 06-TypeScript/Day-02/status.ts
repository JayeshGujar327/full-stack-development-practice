type Status = 'todo' | 'doing' | 'done';
function label(status: Status): string {
  switch (status) {
    case 'todo': return 'To do';
    case 'doing': return 'In progress';
    case 'done': return 'Complete';
  }
}
console.log('Task:', label('doing'));

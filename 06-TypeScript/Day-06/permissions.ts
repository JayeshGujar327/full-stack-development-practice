// Run: node permissions.ts. Add a role and see what tsc asks you to define.
export {};
type Role = 'reader' | 'editor' | 'owner';
type Action = 'read' | 'edit' | 'publish';

// Record forces every role to have a policy. Empty lists deny all actions.
const grants: Record<Role, readonly Action[]> = {
  reader: ['read'],
  editor: ['read', 'edit'],
  owner: ['read', 'edit', 'publish'],
};
function can(role: Role, action: Action): boolean {
  return grants[role].includes(action);
}
if (can('editor', 'publish') || !can('owner', 'publish')) throw Error('Policy mismatch');
console.log(can('reader', 'read'));

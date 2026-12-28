interface Profile { name: string; website?: string }
function describe(profile: Profile): string { return profile.name + ': ' + (profile.website ?? 'no website'); }
console.log(describe({name:'Jayesh'}));
console.log(describe({name:'Asha',website:'example.test'}));

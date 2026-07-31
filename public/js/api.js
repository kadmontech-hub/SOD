async function request(url,options={}){
  const response=await fetch(url,{headers:{'content-type':'application/json',...(options.headers||{})},...options});
  const body=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(body.error||`Error ${response.status}`);
  return body;
}
export const api={
  health:()=>request('/api/health'),
  getState:()=>request('/api/state'),
  getReflections:()=>request('/api/reflections'),
  createReflection:data=>request('/api/reflections',{method:'POST',body:JSON.stringify(data)}),
  updateReflection:(id,data)=>request(`/api/reflections/${encodeURIComponent(id)}`,{method:'PUT',body:JSON.stringify(data)}),
  deleteReflection:id=>request(`/api/reflections/${encodeURIComponent(id)}`,{method:'DELETE'}),
  dialogue:message=>request('/api/dialogue',{method:'POST',body:JSON.stringify({message})}),
  getAdmin:()=>request('/api/admin/content'),
  saveAdmin:data=>request('/api/admin/content',{method:'PUT',body:JSON.stringify(data)})
};

// Occasional wind sets. Same phase and envelope on the water, hulls and spray.
export function surge(x,z,t){
  const along=x*-.946+z*.324;
  const pack=Math.max(0,Math.cos(along*.0127-t*.186+.67*Math.sin(z*.008)));
  const u=along*.126-t*1.131+.41*Math.sin(z*.026+t*.31);
  return pack**6*(Math.sin(u)*.92-.18*Math.cos(2*u));
}

type Direction="ne"|"n"|"s"|"e"|"plus"|"close";
export default function Icon({direction="ne"}:{direction?:Direction}){
 const paths={ne:"M41.36,12.87L5.12,48.97l-5.12-5.03L35.9,7.73l-31.98-.4c-.78-1.81-.82-4.75-.33-7.26l45.21-.07.07,45.46-6.96-.03-.54-32.56Z",n:"M35.29,65.52l-7.35.13-.17-51.38L4.77,36.92c-2.05-1.46-4.1-3.55-4.77-5.38L31.66,0l31.95,31.86-4.88,5.18-23.09-22.68-.35,51.16Z",s:"M63.85 33.61 31.88 65.56 0 33.75 4.57 28.03 28.21 51.36 28.35 .31 35.44 0 35.65 51.37 59.01 28.35 63.85 33.61Z",e:"M168.43,321.86l-25.57-25.24,117.13-117.44L0,179.09v-36.88s259.64-.12,259.64-.12L142.69,24.78c8.53-8.52,16.66-16.93,25.98-24.78l140.67,140.69c1.79,1.79,20.01,20.02,20.01,20.02l-15.63,16.2c-1.07,1.11-1.38,1.84-3.11,2.74l-142.17,142.21Z"};
 if(direction==="plus"||direction==="close")return <svg className="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{direction==="plus"?<path d="M12 4v16M4 12h16"/>:<path d="m5 5 14 14M19 5 5 19"/>}</svg>;
 const views={ne:"0 0 48.87 48.97",n:"0 0 63.62 65.65",s:"0 0 63.85 65.56",e:"0 0 329.35 321.86"};
 return <svg className="ui-icon" viewBox={views[direction]} fill="currentColor" aria-hidden="true"><path d={paths[direction]}/></svg>;
}

import { student, city, state } from "../App";
function Printname() {
  return (
    <>
      <student.Consumer>
        {(val) => {
          return <>
          <city.Consumer>
            {
              (ct)=>{
              return(
                <>
                <state.Consumer>
                  {
                    (st)=>{
                     return(
                      <>
                      <h1>{val}: {ct}: {st}</h1>
                      </>
                     )
                    }
                  }
                </state.Consumer>
                </>
              )
              }
            }
          </city.Consumer>
          </>;
        }}
      </student.Consumer>
    </>
  );
}
export default Printname;

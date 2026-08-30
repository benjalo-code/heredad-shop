
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import * as XLSX from 'xlsx';
import './App.css'
import { useEffect } from 'react';
// import  {data_cero}  from './objeto.jsx';

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

function App() {
  const [value, setValue] = useState(0.0);
  const [id, seId] = useState(1)
  const [factura, setFactura] = useState([{id: 1,producto:"",costo: "0.0"}]);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
  const [count, setCount] = useState(0)
    const [excelFile, setExcelFile] = useState(null);
  const [typeError, setTypeError] = useState(null);
  const [texto, setTexto] = useState("");

  // submit state
  const [excelData, setExcelData] = useState([{producto:"",preciobs: 0.0,dolar: 0.0}]);
  const [excelmodData, setmodExcelData] = useState([{producto:"",preciobs: 0.0,dolar: 0.0}]);



  // onchange event
  const handleFile=(e)=>{
    let fileTypes = ['application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','text/csv'];
    let selectedFile = e.target.files[0];
    if(selectedFile){
      if(selectedFile&&fileTypes.includes(selectedFile.type)){
        setTypeError(null);
        let reader = new FileReader();
        reader.readAsArrayBuffer(selectedFile);
        reader.onload=(e)=>{
          setExcelFile(e.target.result);
        }
      }
      else{
        setTypeError('Please select only excel file types');
        setExcelFile(null);
      }
    }
    else{
      console.log('Please select your file');
    }
  }
  
  // submit event
  const handleFileSubmit=(e)=>{
    e.preventDefault();
    if(excelFile!==null){
      const workbook = XLSX.read(excelFile,{type: 'buffer'});
      const worksheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[worksheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);
      setExcelData(data.slice(0,700));
      setmodExcelData(data.slice(0,700));
    }
  }
  const button_style = {
    marginTop: '10px',
    marginLeft: "10px"
  };

  // const consolelog = (e)=>{
  //   console.log(excelData)
  //   // alert(texto)

  //   const resultado = excelData.filter(item => 
  //     item.producto.toLowerCase().includes(texto.toLowerCase())
  //   );
  //   if (resultado.length === 0) { // Pare validar si incluye algo o no
  //     alert("no hay resultados")
  //     console.log(resultado)
  //   } else {
      
  //    setmodExcelData(resultado);
  //   }

  
  // }
  const suma=(descripcion,monto)=>{
    console.log(descripcion,monto)
    seId(id+1)
    // setFactura(prevFactura => [...prevFactura, {producto:descripcion,costo: (monto).toFixed(2)}])
    setFactura(prevFactura => [...prevFactura, {id: id,producto:descripcion,costo: monto}])
    setCount(count+parseFloat(monto))
  }
  const limpieza =()=>{
    setCount(0.0)
    setFactura([{id: 1,producto:"",costo: "0.0"}]);
    // console.log(factura)
    // console.log(data_cero)
  }
  const eliminar = (codigo,monto) => {
    const monto_nuevo = (parseFloat(count)).toFixed(2) - (parseFloat(monto)).toFixed(2)
    console.log(monto,count)
    setCount(monto_nuevo)
    //setFactura([{producto:"",costo: "0.0"}]);
    setFactura(factura.filter(item => item.id !== codigo));

  }
useEffect(() => {
    const resultado = excelData.filter(item => 
      item?.producto?.toLowerCase().includes(texto.toLowerCase())
    );
    setmodExcelData(resultado);
  }, [texto, excelData]);
  return (
    <>

    <section className='Cuerpo'>


    <Box className="caja-contenedora" sx={{ width: { xs: '380px', md: '1000px' }, mt: 4 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Productos" />
                    <Tab label="Factura" />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                
         <div className="wrapper">

      <h3>Lista de precios</h3>
      <p>Cargue el archivo excel:</p>

      {/* form */}
      <form className="form-group custom-form" onSubmit={handleFileSubmit}>
        <input type="file" className="form-control" required onChange={handleFile} />
        <button style={button_style} type="submit" className="btn btn-success btn-md">Cargar Datos</button>
        {typeError&&(
          <div className="alert alert-danger" role="alert">{typeError}</div>
        )}
      </form>
      <div className='buscador'>
        <button style={button_style} className="btn btn-success btn-md">Buscar</button>
        <input className="texto" type="text" id="buscador" placeholder="Buscar..." onChange={(e)=> {setTexto(e.target.value)}}></input>
      </div>
      
      {/* view data */}
      <div className="viewer">
        {excelData?(
          <div className="table-responsive">
            <table className="table">

              <thead>
                <tr>

                </tr>
                {/* <tr>
                  {Object.keys(excelmodData[0]).map((key)=>(
                    <th key={key}>{key}</th>
                  ))}
                </tr> */}
                <tr>
                   <th>Descripcion</th>
                   <th>Precios Bs</th>
                   <th>Dolar</th>
                   <th>Accion</th>
                </tr>
              </thead>

              <tbody>
                {
                  excelmodData.map((individualExcelData, index)=>(
                  <tr key={index}>
                    <td >{individualExcelData.producto}</td>
                    <td >{(parseFloat(individualExcelData.preciobs)).toFixed(2)}</td>
                    <td >{(parseFloat(individualExcelData.dolar)).toFixed(2)}</td>
                    <td ><button type="submit" className="btn btn-success btn-md" onClick={() => suma(individualExcelData.producto,individualExcelData.preciobs)}>Sumar Item</button></td>
                  </tr>
                ))
                }
                {/* {excelmodData.map((individualExcelData, index)=>(
                  <tr key={index}>
                    {Object.keys(individualExcelData).map((key)=>(
                      <td key={key}>{individualExcelData[key]}</td>
                    ))}
                  </tr>
                ))} */}
              </tbody>

            </table>
          </div>
        ):(
          <div>No File is uploaded yet!</div>
        )}
      </div>

    </div>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                        <div className="table-responsive">
            <table className="table">

              <thead>
                <tr>

                </tr>
                {/* <tr>
                  {Object.keys(excelmodData[0]).map((key)=>(
                    <th key={key}>{key}</th>
                  ))}
                </tr> */}
                <tr>
                   {/* <th>ID</th> */}
                   <th>Producto</th>
                   <th>Costo Bs</th>

                </tr>
              </thead>

              <tbody>
                {
                  factura.map((individualExcelData, index)=>(
                  <tr key={index}>
                    {/* <td >{individualExcelData.id}</td> */}
                    <td >{individualExcelData.producto}</td>
                    <td >{(parseFloat(individualExcelData.costo)).toFixed(2)}</td>
                    <td ><button type="submit" className="btn btn-danger btn-md" onClick={() => eliminar(individualExcelData.id,individualExcelData.costo)}>Eliminar</button></td>
                  </tr>
                ))
                }
                {/* {excelmodData.map((individualExcelData, index)=>(
                  <tr key={index}>
                    {Object.keys(individualExcelData).map((key)=>(
                      <td key={key}>{individualExcelData[key]}</td>
                    ))}
                  </tr>
                ))} */}
              </tbody>

            </table>
          </div>
                <p className="ticks">La suma total de los items es: {(parseFloat(count)).toFixed(2)}</p>
                
                <button type="submit" className="btn btn-success btn-md" onClick={() => limpieza()} style={button_style}>Limpiar monto</button>

            </CustomTabPanel>
        </Box>

      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App

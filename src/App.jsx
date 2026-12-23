import  { useState } from 'react';

export default function DashboardAsociacion() {
  // Fondos iniciales heredados (Constante estricta)
  const FONDOS_ANTERIORES = 1783.50;

  // Carga inicial de datos estructurados como objetos
  const [ingresos] = useState([
    { id: 1, fecha: "16/06/2026", nombre: "Aportes Isabel Dávila Junio, Julio, Agosto", valor: 30.00 },
    { id: 2, fecha: "19/06/2026", nombre: "Aportes Darwin Puetate Enero a Junio", valor: 60.00 },
    { id: 3, fecha: "19/06/2026", nombre: "Aportes no socios", valor: 40.00 },
    { id: 4, fecha: "25/06/2026", nombre: "Evento Futbol Ec vs Alem", valor: 75.05 },
    { id: 5, fecha: "01/07/2026", nombre: "Aporte Suarez Espinosa Ivonne (Febrero Marzo 2026)", valor: 20.00 },
    { id: 6, fecha: "01/07/2026", nombre: "Aporte Tonato Zapata John Jairo (Abril, Mayo Junio 2026)", valor: 30.00 },
    { id: 7, fecha: "06/07/2026", nombre: "Ingreso por Cafetería", valor: 56.19 },
    { id: 8, fecha: "21/07/2026", nombre: "Aportes socios Junio", valor: 600.00 },
    { id: 9, fecha: "22/07/2026", nombre: "Aportes Carmen Romero (Mayo, Junio 2026)", valor: 20.00 },
    { id: 10, fecha: "27/07/2026", nombre: "Aportes PAGUAY LOPEZ KLEBER RENE (enero a septiembre 2026)", valor: 65.00 },
    { id: 11, fecha: "31/07/2026", nombre: "Aportes socios Mayo", valor: 472.35 },
    { id: 12, fecha: "06/08/2026", nombre: "Ingreso por Cafetería", valor: 52.50 },
    { id: 13, fecha: "11/08/2026", nombre: "Aportes Priscila Carrera", valor: 70.00 },
    { id: 14, fecha: "18/08/2026", nombre: "Aportes socios Julio", valor: 630.94 },
    { id: 15, fecha: "20/08/2026", nombre: "Aportes Carmen Romero(Julio 2026)", valor: 10.00 },
    { id: 16, fecha: "10/09/2026", nombre: "Aportes Carmen Romero(Agosto, Septiembre, Octubre 2026)", valor: 30.00 },
    { id: 17, fecha: "11/09/2026", nombre: "Aportes Carmen Romero(Noviembre, Diciembre 2026)", valor: 20.00 },
    { id: 18, fecha: "15/09/2026", nombre: "Aportes Isabel Dávila (Septiembre, Octubre 2026)", valor: 20.00 },
    { id: 19, fecha: "15/09/2026", nombre: "Aportes socios Agosto", valor: 638.15 },
    { id: 20, fecha: "25/09/2026", nombre: "Aportes SILVA SACON WILLIAM DANIEL ($34 - años anteriores)", valor: 34.00 },
    { id: 21, fecha: "25/09/2026", nombre: "Ingresos venta de Humitas", valor: 163.25 },
    { id: 22, fecha: "30/09/2026", nombre: "Aportes Martha Lagua (se igualó al año)", valor: 34.00 },
    { id: 23, fecha: "02/10/2026", nombre: "Pago Humitas Fabricio", valor: 6.25 },
    { id: 24, fecha: "02/10/2026", nombre: "Ingreso por Cafeteria Agosto", valor: 25.00 },
    { id: 25, fecha: "02/10/2026", nombre: "Ingreso por Cafeteria Septiembre", valor: 24.60 },
    { id: 26, fecha: "12/10/2026", nombre: "Aporte Darwin Puetate Julio a Diciembre 2026", valor: 60.00 },
    { id: 27, fecha: "12/10/2026", nombre: "Ingresos paseo Molinuco.", valor: 520.50 },
    { id: 28, fecha: "14/10/2026", nombre: "Aportes Lady Morales Julio-Agosto.", valor: 20.00 },
    { id: 29, fecha: "16/10/2026", nombre: "Aportes socios Septiembre", valor: 692.46 },
    { id: 30, fecha: "16/10/2026", nombre: "Aporte BRAVO HERRERA MARCO PATRICIO ($20 - años anteriores)", valor: 20.00 },
    { id: 31, fecha: "16/10/2026", nombre: "TRASNFERENCIAS CHOCLOS", valor: 63.00 },
    { id: 32, fecha: "16/10/2026", nombre: "EFECTIVO CHOCLOS", valor: 85.00 },
    { id: 33, fecha: "16/10/2026", nombre: "Colada Morada vasos vendidos", valor: 12 },
    { id: 34, fecha: "04/11/2026", nombre: "Aportes Lady Morales SEPTIEMBRE.", valor: 10.00 },
    { id: 35, fecha: "04/11/2026", nombre: "Colada Morada vasos vendidos GP", valor: 10 },
    { id: 36, fecha: "04/11/2026", nombre: "Pago choclos Verónica Farinango", valor: 1.50 },
    { id: 37, fecha: "04/11/2026", nombre: "Pago choclos Alicita Q", valor: 1.50 },
    { id: 38, fecha: "02/10/2026", nombre: "Ingreso por Cafeteria Octubre", valor: 60.00 },
    { id: 39, fecha: "02/11/2026", nombre: "Aporte Klever Paguay Octubre y Noviembre", valor: 20.00 },
    { id: 40, fecha: "13/11/2026", nombre: "Aporte Isabel Dávila (Noviembre 2026)", valor: 10.00 },
    { id: 41, fecha: "17/11/2026", nombre: "Aporte CALAN MEJIA JERSSON JOAO ($34 - años anteriores)", valor: 34.00 },
    { id: 42, fecha: "17/11/2026", nombre: "Aporte PEREZ QUIMBIULCO DAISY ESMERALDA ($34 - años anteriores)", valor: 34.00 },
    { id: 43, fecha: "17/11/2026", nombre: "Aporte MALDONADO DUQUE EDGAR DAVID ($34 - años anteriores)", valor: 34.00 },
    { id: 44, fecha: "18/11/2026", nombre: "Aporte QUISHPE CONTENTO CARLOS MARCELO ($34 - años anteriores)", valor: 34.00 },
    { id: 45, fecha: "19/11/2026", nombre: "Aportes socios Octubre", valor: 698.04 },
    { id: 46, fecha: "19/11/2026", nombre: "Aporte BRAVO HERRERA MARCO PATRICIO ($14 - años anteriores)", valor: 14.00 },
    { id: 47, fecha: "19/11/2026", nombre: "Aporte Suarez Espinosa Ivonne ($50 - Abril -Agosto 2026)", valor: 50.00 },
    { id: 48, fecha: "19/11/2026", nombre: "Aporte Quimis Abel Linder ABRIL A JULIO", valor: 40.00 },
    { id: 49, fecha: "24/11/2026", nombre: "DAVID SAMANIEGO COMPRA CHOCLO Y HUMITA", valor: 3.00 },
    { id: 50, fecha: "24/11/2026", nombre: "Aporte MORALES GUA¥A DIANA CAROLINA ($34 - años anteriores)", valor: 34.00 },
    { id: 51, fecha: "27/11/2026", nombre: "Aporte JACOME ACOSTA NUVIA VIVIANA ($34 - años anteriores)", valor: 34.00 },
    { id: 52, fecha: "30/11/2026", nombre: "Aporte Julio a Diciembre Tonato Zapata John Jairo", valor: 60.00 },
    { id: 53, fecha: "02/12/2026", nombre: "Aporte Suarez Espinosa Ivonne ($30 - Septiembre - Noviembre 2026)", valor: 30.00 },
    { id: 54, fecha: "03/12/2026", nombre: "Aporte Isabel Dávila (Diciembre 2026)", valor: 10.00 },
    { id: 55, fecha: "04/12/2026", nombre: "Ganancia Venta de Hornados", valor: 426.00 },
    { id: 56, fecha: "04/12/2026", nombre: "APORTE CARRERA PILLALAZO JESICA PRICILA (AGOSTO-NOVIEMBRE)", valor: 40.00 },
    { id: 57, fecha: "08/12/2026", nombre: "APORTE JACOME LARA LEONARDO PATRICIO (SEPTIEMBRE-DICIEMBRE)", valor: 40.00},
    { id: 58, fecha: "09/10/2026", nombre: "Ingreso por Cafeteria Noviembre", valor: 50.00 },
    { id: 59, fecha: "10/12/2026", nombre: "Aporte Quimis Abel Linder AGOSTO A NOVIEMBRE 2026", valor: 40.00 },
    { id: 60, fecha: "16/12/2026", nombre: "Aporte Almuerzo ASO EDWIN CARVAJAL", valor: 30.00 },
    { id: 61, fecha: "08/12/2026", nombre: "APORTE PAGUAY LOPEZ KLEBER RENE (DICIEMBRE)", valor: 10.00},
    { id: 62, fecha: "18/12/2026", nombre: "Aporte Almuerzo ASO ALEX CANGO", valor: 30.00 },
    { id: 63, fecha: "18/12/2026", nombre: "Aporte socios Noviembre", valor: 672.37 },
    { id: 64, fecha: "18/12/2026", nombre: "Aporte Almuerzo ASO IZURIETA MURGUEITIO MARTIN ALESSANDRO", valor: 30.00 },
    { id: 65, fecha: "18/12/2026", nombre: "Aporte SANDRA VILCAHUANO ($34 - años anteriores)", valor: 34.00 },
    { id: 66, fecha: "18/12/2026", nombre: "Aporte Almuerzo ASO GOROZABEL ANZULES  YADIRA MELISSA", valor: 30.00 },
    { id: 67, fecha: "18/12/2026", nombre: "Venta Pavo Jorge Santamaría", valor: 35.00 },
    { id: 68, fecha: "18/12/2026", nombre: "Aporte Quimis Abel Linder DICIEMBRE 2026", valor: 10.00 },
    { id: 69, fecha: "22/12/2026", nombre: "Aporte TIPANLUISA MALDONADO CONSUELO DEL P. ($34 - años anteriores)", valor: 34.00 },
    { id: 70, fecha: "22/12/2026", nombre: "Aporte LOPEZ MACIAS MAYRA ISABEL ($34 - años anteriores)", valor: 34.00 },
    { id: 71, fecha: "22/12/2026", nombre: "Venta Pavo Rosita", valor: 35.00 },
    { id: 71, fecha: "22/12/2026", nombre: "Devolución garantía local", valor: 25.00 },
     { id: 71, fecha: "23/12/2026", nombre: "Venta Pavo Rosita 2", valor: 35.00 },
  ]);

  const [egresos] = useState([
    { id: 1, fecha: "19/06/2026", nombre: "Servilletas (100) evento ASO", valor: 1.00 },
    { id: 2, fecha: "19/06/2026", nombre: "Recuerdos porta-celulares evento ASO", valor: 111.00 },
    { id: 3, fecha: "19/06/2026", nombre: "Bebidas evento ASO", valor: 33.12 },
    { id: 4, fecha: "19/06/2026", nombre: "Fritadas evento ASO", valor: 252.00 },
    { id: 5, fecha: "19/06/2026", nombre: "Brindis (6 champagne) evento ASO", valor: 30.00 },
    { id: 6, fecha: "19/06/2026", nombre: "Vasos (100 vasos colereos, 100 brindis) evento ASO", valor: 2.50 },
    { id: 7, fecha: "19/06/2026", nombre: "Flores evento ASO", valor: 4.00 },
    { id: 8, fecha: "19/06/2026", nombre: "Chupetes evento ASO", valor: 2.00 },
    { id: 9, fecha: "19/06/2026", nombre: "Hora loca adornos evento ASO", valor: 8.00 },
    { id: 10, fecha: "19/06/2026", nombre: "Sonido evento ASO", valor: 10.00 },
    { id: 11, fecha: "10/07/2026", nombre: "Compra bebidas eleciones (190)", valor: 44.00 },
    { id: 12, fecha: "21/07/2026", nombre: "Devolución aportes cobrados en exceso con corte a Junio (Ali Quizhpe)", valor: 88.99 },
    { id: 13, fecha: "21/07/2026", nombre: "Transferencia interbancaria devolución aportes", valor: 0.41 },
    { id: 14, fecha: "21/07/2026", nombre: "Cobro cheque por 2.86 por devolución de cheque Aportes Mayo", valor: 2.86 },
    { id: 15, fecha: "25/07/2026", nombre: "Arreglo floral hc", valor: 20.00 },
    { id: 16, fecha: "28/07/2026", nombre: "Arreglo floral vj", valor: 20.00 },
    { id: 17, fecha: "29/07/2026", nombre: "Retiro Cheque rebotado Agencia", valor: 0.70 },
    { id: 18, fecha: "13/08/2026", nombre: "Reserva cena Navideña", valor: 150 },
    { id: 19, fecha: "19/08/2026", nombre: "Reserva regalo navidad", valor: 1200 },
    { id: 20, fecha: "03/09/2026", nombre: "Devolución Aporte Alicia Quizhpe Julio", valor: 30.94 },
    { id: 21, fecha: "03/09/2026", nombre: "Devolución Aporte Alicia Quizhpe Agosto", valor: 37.22 },
    { id: 22, fecha: "25/09/2026", nombre: "Humitas", valor: 51.82 },
    { id: 23, fecha: "25/09/2026", nombre: "Compra gastos insumos cafe, y servir hurmitas", valor: 36.00 },
    { id: 24, fecha: "25/09/2026", nombre: "Arreglo Floral M.M", valor: 20.00 },
    { id: 25, fecha: "01/10/2026", nombre: "Gastos CD", valor: 10.00 },
    { id: 26, fecha: "02/10/2026", nombre: "Arreglo Floral E.M", valor: 15.00 },
    { id: 27, fecha: "07/10/2026", nombre: "Pago comida Molinuco", valor: 336.00 },
    { id: 28, fecha: "07/10/2026", nombre: "Pago Aguas", valor:10.25 },
    { id: 29, fecha: "07/10/2026", nombre: "Pago Transporte", valor:200.00 },
    { id: 30, fecha: "16/10/2026", nombre: "Pago platos choclos", valor:6.65 },
    { id: 31, fecha: "16/10/2026", nombre: "Choclos", valor:57.00 },
    { id: 32, fecha: "16/10/2026", nombre: "AJÍ", valor:4.50 },
    { id: 32, fecha: "16/10/2026", nombre: "GAS", valor:3.50 },
    { id: 33, fecha: "23/10/2026", nombre: "Ingredienes colada Morada", valor:120.00 },
    { id: 34, fecha: "23/10/2026", nombre: "Guaguas de pan", valor:437.59 },
    { id: 35, fecha: "27/10/2026", nombre: "Vasos colada", valor:46.00 },
    { id: 36, fecha: "23/10/2026", nombre: "Elaboración colada Morada", valor:30.00 },
    { id: 37, fecha: "06/11/2026", nombre: "Devolución Aporte Alicia Quizhpe Septiembre", valor:32.09 },
    { id: 38, fecha: "06/11/2026", nombre: "Devolución Aporte Klever Paguay Agosto", valor:0.93 },
    { id: 39, fecha: "06/11/2026", nombre: "Devolución Aporte Klever Paguay Septiembre", valor:70.37 },
    { id: 40, fecha: "19/11/2026", nombre: "Devolución Aporte Alicia Quizhpe Octubre", valor: 64.62 },
    { id: 41, fecha: "19/11/2026", nombre: "Devolución Aporte Quimis Abel Linder Octubre", valor: 43.42 },
    { id: 42, fecha: "23/11/2026", nombre: "Pago 70% Regalos", valor: 497.00 },
    { id: 43, fecha: "24/11/2026", nombre: "Pago 100% Cena 73 personas", valor: 1820.00 },
    { id: 44, fecha: "27/11/2026", nombre: "Pago 100% Regalos 2", valor: 1041.99 },
    { id: 45, fecha: "04/12/2026", nombre: "Gastos fiestas de Quito (desfile, refrigerios, inscripción coche de madera)", valor: 42.00 },
    { id: 46, fecha: "10/12/2026", nombre: "Pago envió de regalos", valor: 15.00 },
    { id: 47, fecha: "16/12/2026", nombre: "Pago GASTOS DECORACION y SOBRES NAVIDAD", valor: 20.00 },
    { id: 48, fecha: "18/12/2026", nombre: "Devolución Aporte Alicia Quizhpe Octubre", valor: 55.79 },
    { id: 49, fecha: "21/12/2026", nombre: "Pago 30% Regalos", valor: 229.50 },
    { id: 50, fecha: "21/12/2026", nombre: "Reserva regalo navidad (restante pavos)", valor: 1225.50 },
    { id: 51, fecha: "19/12/2026", nombre: "Devolución Aporte Quimis Abel Linder Noviembre", valor: 26.58 },
    { id: 52, fecha: "22/12/2026", nombre: "Pago almuerzos no socios", valor: 100.00 },
    { id: 53, fecha: "22/12/2026", nombre: "Pago Bebidas Whyski", valor: 147.00 },
    { id: 54, fecha: "22/12/2026", nombre: "Pago Guitig, Imperial toronja", valor: 35.04 },
    { id: 54, fecha: "22/12/2026", nombre: "Pago vasos rotos", valor: 10 },
    { id: 54, fecha: "22/12/2026", nombre: "Pago hora adicional local", valor: 100.00 },

  ]);


  const totalIngresos = ingresos.reduce((sum, item) => sum + item.valor, 0)+FONDOS_ANTERIORES ;
  const totalEgresos = egresos.reduce((sum, item) => sum + item.valor, 0);
  const saldoAFavor =  totalIngresos - totalEgresos;

  return (
    <div 
      className="container-fluid px-4 px-lg-5 py-4 " 
      style={{ 
        backgroundColor: '#ffffff', 
        minHeight: '100vh',
        fontFamily: '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif'
      }}
    >
      {/* --- MASTHEAD / ENCABEZADO CORPORATIVO --- */}
      <header className="mb-5 pb-3 border-bottom" style={{ borderColor: '#e0e0e0' }}>
        <div className="d-flex justify-content-between align-items-end flex-wrap gap-2">
          <div>
            <span 
              className="text-uppercase text-muted d-block" 
              style={{ fontSize: '12px', letterSpacing: '0.32px', color: '#525252' }}
            >
              Facultad de Filosofía, Letras y Ciencias de la Educación
            </span>
            <h1 className="fw-light m-0 mt-1" style={{ fontSize: '32px', color: '#161616' }}>
              Asociación de Empleados y Trabajadores
            </h1>
          </div>
          <div>
            <span className="text-uppercase text-muted" style={{ fontSize: '12px', letterSpacing: '0.32px' }}>
              Corte de cuentas institucional
            </span>
          </div>
        </div>
      </header>


      <div className="mb-2" style={{ backgroundColor: '#f4f4f4', padding: '24px' }}>
        <div className="row align-items-center g-3">
          <div className="col-md-8">
            <span 
              className="text-uppercase d-block fw-semibold" 
              style={{ fontSize: '12px', letterSpacing: '0.32px', color: '#525252' }}
            >
              Fondos de administración previa
            </span>
            <p className="m-0 mt-2 text-dark" style={{ fontSize: '20px', fontWeight: '300' }}>
              Asociación anterior entregó fondos de: <span className="fw-semibold">${FONDOS_ANTERIORES.toFixed(2)}</span>
            </p>
            <small className="d-block mt-1" style={{ fontSize: '12px', color: '#6f6f6f' }}>
              el 09 de junio de 2026 a las 08:10
            </small>
          </div>
          <div className="col-md-4 text-md-end">
            <a 
              href="/docs/informe.xlsx" 
              download 
              className="btn btn-outline-dark rounded-0 text-uppercase fw-semibold"
              style={{ 
                fontSize: '14px', 
                padding: '14px 24px', 
                letterSpacing: '0.16px',
                borderWidth: '1px'
              }}
            >
              Descargar reporte anterior
            </a>
          </div>
        </div>
      </div>





      <div className="row g-4 mb-5 py-4">
        {/* Bloque Ingresos (Estructura Verde) */}
        <div className="col-md-4">
          <div 
            className="h-100" 
            style={{ 
              backgroundColor: '#f4f4f4', 
              padding: '24px', 
              borderLeft: '4px solid #24a148' 
            }}
          >
            <span 
              className="text-uppercase d-block mb-3" 
              style={{ fontSize: '12px', letterSpacing: '0.32px', color: '#24a148', fontWeight: '600' }}
            >
              Total ingresos actuales
            </span>
            <span className="d-block" style={{ fontSize: '24px', color: '#161616', fontWeight: '400' }}>
              +${totalIngresos.toFixed(2)}
            </span>
          </div>
        </div>




        <div className="col-md-4">
          <div 
            className="h-100" 
            style={{ 
              backgroundColor: '#f4f4f4', 
              padding: '24px', 
              borderLeft: '4px solid #da1e28' 
            }}
          >
            <span 
              className="text-uppercase d-block mb-3" 
              style={{ fontSize: '12px', letterSpacing: '0.32px', color: '#da1e28', fontWeight: '600' }}
            >
              Total egresos actuales
            </span>
            <span className="d-block" style={{ fontSize: '24px', color: '#161616', fontWeight: '400' }}>
              -${totalEgresos.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Bloque Saldo Neto (Estructura IBM Carbon Dark) */}
        <div className="col-md-4">
          <div className="h-100 text-white" style={{ backgroundColor: '#161616', padding: '24px' }}>
            <span 
              className="text-uppercase d-block mb-3" 
              style={{ fontSize: '12px', letterSpacing: '0.32px', color: '#c6c6c6' }}
            >
              Saldo a favor total
            </span>
            <span className="d-block" style={{ fontSize: '24px', fontWeight: '400' }}>
              ${saldoAFavor.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* --- KARDEX DE OBJETOS --- */}
      <div className="row g-5">
        {/* Tabla de Ingresos */}
        <div className="col-lg-6">
          <div className="mb-3 pb-2" style={{ borderBottom: '2px solid #24a148' }}>
            <h2 
              className="text-uppercase m-0" 
              style={{ fontSize: '14px', letterSpacing: '0.16px', color: '#24a148', fontWeight: '600' }}
            >
              Ingresos
            </h2>
          </div>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr style={{ fontSize: '12px', color: '#525252', borderBottom: '1px solid #c6c6c6' }}>
                  <th scope="col" className="fw-normal py-2" style={{ width: '25%' }}>Fecha</th>
                  <th scope="col" className="fw-normal py-2">Descripción del objeto</th>
                  <th scope="col" className="fw-normal py-2 text-end" style={{ width: '25%' }}>Valor</th>
                </tr>
              </thead>
              <tbody>
                {ingresos.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #e0e0e0', fontSize: '14px' }}>
                    <td className="py-3" style={{ color: '#525252', fontFamily: 'monospace' }}>{item.fecha}</td>
                    <td className="py-3" style={{ color: '#161616' }}>{item.nombre}</td>
                    {/* El valor individual permanece con el color neutro de datos de la interfaz */}
                    <td className="py-3 text-end" style={{ color: '#161616' }}>${item.valor.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla de Egresos */}
        <div className="col-lg-6">
          <div className="mb-3 pb-2" style={{ borderBottom: '2px solid #da1e28' }}>
            <h2 
              className="text-uppercase m-0" 
              style={{ fontSize: '14px', letterSpacing: '0.16px', color: '#da1e28', fontWeight: '600' }}
            >
              Egresos
            </h2>
          </div>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr style={{ fontSize: '12px', color: '#525252', borderBottom: '1px solid #c6c6c6' }}>
                  <th scope="col" className="fw-normal py-2" style={{ width: '25%' }}>Fecha</th>
                  <th scope="col" className="fw-normal py-2">Descripción del objeto</th>
                  <th scope="col" className="fw-normal py-2 text-end" style={{ width: '25%' }}>Valor</th>
                </tr>
              </thead>
              <tbody>
                {egresos.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #e0e0e0', fontSize: '14px' }}>
                    <td className="py-3" style={{ color: '#525252', fontFamily: 'monospace' }}>{item.fecha}</td>
                    <td className="py-3" style={{ color: '#161616' }}>{item.nombre}</td>
                    {/* El valor individual permanece con el color neutro de datos de la interfaz */}
                    <td className="py-3 text-end" style={{ color: '#161616' }}>${item.valor.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>


       {/* --- SECCIÓN DE NOTICIAS E INFORMES --- */}

      <div className="row g-5 mt-2">
        <div className="col-12">
          {/* Encabezado con el acento IBM Blue 60 */}
          <div className="d-flex justify-content-between align-items-center mb-4 pb-2" style={{ borderBottom: '2px solid #0f62fe' }}>
            <h2 
              className="text-uppercase m-0 fw-bold tracking-wider" 
              style={{ fontSize: '14px', color: '#0f62fe' }}
            >
              Noticias e Información Institucional
            </h2>
            <span className="badge bg-light text-muted border rounded-pill fw-normal">Actualizado</span>
          </div>

          {/* Bloque de Noticia Plana (Superficie Gray 10) */}
          <div className="p-4" style={{ backgroundColor: '#f4f4f4' }}>
            <div className="row g-3 align-items-start">
              {/* Columna de Metadatos */}
              <div className="col-md-2">
                <span 
                  className="text-uppercase fw-semibold d-block mb-1" 
                  style={{ fontSize: '11px', letterSpacing: '0.32px', color: '#0f62fe' }}
                >
                  Agradecimiento
                </span>
                <span 
                  style={{ fontSize: '12px', letterSpacing: '0.32px', color: '#6f6f6f', fontFamily: 'monospace' }}
                >
                  17/06/2026
                </span>
              </div>

              {/* Columna de Contenido */}
              <div className="col-md-10">
                <h3 className="h6 fw-semibold text-dark mb-2" style={{ letterSpacing: '0.16px' }}>
                  Reconocimiento a la Gestión y Cooperación Institucional
                </h3>
                <p className="m-0 text-secondary" style={{ fontSize: '14px', lineHeight: '1.50', color: '#525252' }}>
                  La Asociación de Empleados y Trabajadores expresa su sincero agradecimiento a la gestión realizada por la <strong>AsoProfi de la Facultad de Filosofía, Letras y Ciencias de la Educación</strong>, y de manera especial a la <strong>Dra. Jittomy Díaz</strong>, por su valiosa colaboración y apertura para coordinar y hacer posible la recepción efectiva de los aportes mensuales de los socios. Este esfuerzo conjunto fortalece la transparencia y la continuidad financiera de nuestra Asociación.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


        <footer className="container-fluid mt-5 px-0">
          {/* Línea divisoria continua de borde a borde */}
          <div style={{ borderTop: '1px solid #e0e0e0', width: '100%' }}></div>
          
          {/* Contenedor del contenido alineado al grid general */}
          <div className="px-4 px-lg-5 py-4 d-flex justify-content-end align-items-center">
            <div className="d-flex align-items-center">
              <span 
                style={{ 
                  fontSize: '12px', 
                  letterSpacing: '0.16px', 
                  color: '#8d8d8d',
                  fontFamily: '"IBM Plex Sans", sans-serif'
                }}
              >
                Elaborado por:&nbsp;
              </span>
              <span 
                className="fw-medium text-dark" 
                style={{ 
                  fontSize: '12px', 
                  letterSpacing: '0.16px',
                  fontFamily: '"IBM Plex Sans", sans-serif'
                }}
              >
                Jorge Santamaría Muñoz
              </span>
            </div>
          </div>
        </footer>

    </div>
    
  );
}
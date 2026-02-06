import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  const url = 'https://candidates-api.contalink.com/V1/invoices/11490'; 

    const params = {
    headers: {
      'Authorization': 'UXTY789@!!1', // Header de autorizacion
      'Content-Type': 'application/json', 
    },
  };
  
  // Se envia la peticion
  const res = http.get(url,params);

  // Checa respuesta
  check(res, {
    'is status 200': (r) => r.status === 200, // Verifica si es un 200
    'body contains contacts': (r) => r.body.includes('invoiceNumber'), // Checa si trae el num de factura como respuesta
  });

  sleep(1); // 
}

// Define los parametros de la prueba
export const options = {
  vus: 20, // 20 usuarios
  duration: '30s', // 30 segundos
  thresholds: {
    'http_req_duration': ['p(95)<500'], // 95% de aceptacion
    'checks': ['rate>0.99'], // 99% de aceptacion de respuestas positivas
  },
};
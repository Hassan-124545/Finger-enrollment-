const oracledb = require('oracledb');

const connectionConfig = {
  user: 'YOUR_USER',
  password: 'YOUR_PASSWORD',
  connectString: 'HOST:PORT/SERVICE'
};

async function saveTemplate(empId, template) {
  let conn;
  try {
    conn = await oracledb.getConnection(connectionConfig);
    await conn.execute(
      `INSERT INTO EMPLOYEE_BIOMETRICS (EMP_ID, TEMPLATE, DEVICE_ID, ENROLL_DATE)
       VALUES (:id, :tmpl, :dev, SYSTIMESTAMP)`,
      { id: empId, tmpl: Buffer.from(template, 'base64'), dev: 'U4500-MOCK' },
      { autoCommit: true }
    );
  } finally {
    if (conn) await conn.close();
  }
}

async function getTemplate(empId) {
  let conn;
  try {
    conn = await oracledb.getConnection(connectionConfig);
    const result = await conn.execute(
      `SELECT TEMPLATE FROM EMPLOYEE_BIOMETRICS WHERE EMP_ID=:id`,
      { id: empId }
    );
    if(result.rows.length > 0) {
      return result.rows[0][0].toString('base64');
    }
    return null;
  } finally {
    if (conn) await conn.close();
  }
}

async function logScan(empId, verified) {
  let conn;
  try {
    conn = await oracledb.getConnection(connectionConfig);
    await conn.execute(
      `INSERT INTO WFH_LOGS (EMP_ID, SCAN_TIME, VERIFIED)
       VALUES (:id, SYSTIMESTAMP, :v)`,
      { id: empId, v: verified ? 'Y' : 'N' },
      { autoCommit: true }
    );
  } finally {
    if(conn) await conn.close();
  }
}

module.exports = { saveTemplate, getTemplate, logScan };

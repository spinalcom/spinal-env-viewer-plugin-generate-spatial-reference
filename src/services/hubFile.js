import * as connector from 'spinal-core-connectorjs';

// The file of a Path (server id) on the hub. spinal-core-connectorjs 2.6.0 and later
// add the session the hub may ask for (SpinalHub 4.3.0 and later); with an older
// connector, or before the connection is open, the plain URL as before.
// The connection of the page: the one spinal-browser-viewer opened (spinalSystem.conn),
// else the first one of the connector (FileSystem.get_inst(), the default).
function pageConnection() {
  const system = window.spinal && window.spinal.spinalSystem;
  return (system && system.conn) || undefined;
}

/** URL of the file, for a link, an img src or an iframe */
export function hubFileUrl(id) {
  try {
    if (typeof connector.pathFileUrl === 'function') return connector.pathFileUrl(id, pageConnection());
  } catch (e) {
    /* no connection yet */
  }
  return `/sceen/_?u=${id}`;
}

/** URL and headers to fetch the file with (axios, fetch) */
export function hubFileRequest(id) {
  try {
    if (typeof connector.pathFileRequest === 'function') return connector.pathFileRequest(id, pageConnection());
  } catch (e) {
    /* no connection yet */
  }
  return { url: `/sceen/_?u=${id}`, headers: {} };
}

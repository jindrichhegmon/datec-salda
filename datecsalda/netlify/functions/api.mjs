// Netlify Function v2 – obsluhuje /api/* (viz src/api.mjs). Data jen se vstupenkou z DATEC Portálu.
import { createHandler } from '../../src/api.mjs';
import { db } from '../../src/db.mjs';
import { overPortal } from '../../src/portal-vstup.mjs';

const AUD = (process.env.PORTAL_AUD || 'datec-salda.netlify.app').toLowerCase(); // adresa agendy v DATEC Portálu
const handle = createHandler({ db, pristup: (req) => overPortal(req, AUD) });
export default async (req) => handle(req);
export const config = { path: ['/api', '/api/*'] };

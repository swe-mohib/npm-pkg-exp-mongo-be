import crypto from 'crypto';

export const requestId = (req, res, next) => {
  const headerName = 'X-Request-Id';
  const id = req.headers[headerName.toLowerCase()] || crypto.randomUUID();
  req.id = id;
  res.setHeader(headerName, id);
  next();
};

export default requestId;

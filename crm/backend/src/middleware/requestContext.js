import { nanoid } from 'nanoid';

export const requestContext = (req, res, next) => {
  const requestId = req.get('x-request-id')?.slice(0, 100) || nanoid();
  req.requestId = requestId;
  res.setHeader('x-request-id', requestId);
  next();
};

export default requestContext;

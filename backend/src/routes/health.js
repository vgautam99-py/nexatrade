module.exports = (req, res) => {
  res.json({ status: 'ok', service: 'nexatrade', time: new Date().toISOString() })
}

const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt-nodejs')
const models = require('../models')
const config = require('../public/scripts/config')

var Web3 = require('web3');
var provider = new Web3.providers.HttpProvider(config.HOST);
var web3 = new Web3(provider);

const hashPassword = (password) => {
  return new Promise((resolve, reject) => {
    bcrypt.hash(password, null, null, (err, hash) => {
      if (err) {
        reject(err)
      } else {
        resolve(hash)
      }
    })
  })
}

const passwordsMatch = (password, hash) => {
  return new Promise((resolve, reject) => {
    bcrypt.compare(password, hash, (err, res) => {
      if (err) {
        reject(err)
      } else {
        resolve(res)
      }
    })
  })
}


router.post('/registr', async (req, res) => {

  const name = req.body.name
  const login = req.body.login
  const password = req.body.password
  const passwordvalid = req.body.passwordvalid


  if (!name || !login || !password || !passwordvalid) {
    const fields = [];

    if (!name) fields.push('name');
    if (!login) fields.push('login');
    if (!password) fields.push('pass');
    if (!passwordvalid) fields.push('passwordvalid');


    return res.json({
      ok: false,
      error: 'Все поля должны быть заполнены!',
      fields,
    })

  }

  if (login.length < 3) {
    return res.json({
      ok: false,
      error: 'Длина логина от 3 символов',
      fields: ['email']
    });
  }

  if (!/^[a-zA-Z0-9]+$/.test(login)) {
    return res.json({
      ok: false,
      error: 'Только латинские буквы и цифры!',
      fields: ['email']
    });
  }

  if (password !== passwordvalid) {
    return res.json({
      ok: false,
      error: 'Пароли не совпадают!',
      fields: ['pass', 'valpass']
    });
  }

  if (password.length < 5) {
    res.json({
      ok: false,
      error: 'Минимальная длина пароля 5 символов!',
      fields: ['pass']
    });
  }

  try {



    const candidate = await models.Users.findOne({
      login
    })

    if (candidate) {
      return res.json({
        ok: false,
        error: 'Имя занято!',
        fields: ['login']
      });
    }

    const [admin] = await web3.eth.getAccounts()

    const token = await web3.eth.personal.newAccount()

    await web3.eth.sendTransaction({ from: admin, to: token, value: 800000000000000000 })

    await web3.eth.personal.unlockAccount(token)

    const hash = await hashPassword(password)

    const user = await models.Users.create({
      name: name,
      login: login,
      token: token,
      password: hash
    })

    req.session.userID = user.id
    req.session.userLogin = user.login
    req.session.userToken = user.token

    return res.json({
      ok: true
    });

  } catch {
    return res.json({
      ok: false,
      error: 'Ошибка, попробуйте позже!'
    });
  }

});

router.post('/login', async (req, res) => {
  const login = req.body.login
  const password = req.body.password

  if (!login || !password) {
    const fields = [];

    if (!login) fields.push('login');
    if (!password) fields.push('password');

    return res.json({
      ok: false,
      error: 'Все поля должны быть заполнены!',
      fields,
    })
  }

  const candidate = await models.Users.findOne({
    login
  })

  if (!candidate) {
    return res.json({
      ok: false,
      error: 'Нет такого пользователя',
      fields: ['login', 'password']
    })
  }

  const isMatch = await passwordsMatch(password, candidate.password)

  if (!isMatch) {
    return res.json({
      ok: false,
      error: 'Неправильный пароль',
      fields: ['login', 'password']
    })
  }

  req.session.userID = candidate.id
  req.session.userLogin = candidate.login
  req.session.userToken = candidate.token

  return res.json({
    ok: true
  })



})

router.get('/logout', (req, res) => {
  if (req.session) {
    req.session.destroy(() => {
      res.redirect('/')
    })
  } else {
    res.redirect('/')
  }
})

module.exports = router
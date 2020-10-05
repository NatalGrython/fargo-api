const express = require('express')
const router = express.Router()

const Web3 = require('web3');
const contract = require('truffle-contract');
const path = require('path');

const provider = new Web3.providers.HttpProvider(process.env.HOST);

const contractPath = path.join(__dirname, '..', 'build/contracts', process.env.CONTRACT_NAME + '.json');

const contractJSON = require(contractPath);

const currentContract = contract(contractJSON);

currentContract.setProvider(provider);

const web3 = new Web3(provider);


router.post('/predmet', async (req, res) => {

    const myAccount = req.session.userToken
    const predmet = req.body.predmet
    const balls = req.body.balls

    try {

        const [admin] = await web3.eth.getAccounts();

        const contractInstance = await currentContract.deployed();

        await contractInstance.givetData(myAccount, balls, { from: myAccount, gas: 400000 })

        return res.json({
            ok: true,
            predmet: predmet,
            balls: balls
        })
    } catch (error) {
        return res.json({
            ok: false,
            error: error.message
        })
    }

})

router.post('/download', async (req, res) => {

    const myAccount = req.session.userToken
    const name = req.body.name
    const token = req.body.token

    try {


        const [admin] = await web3.eth.getAccounts()

        const instance = await currentContract.deployed()

        await instance.setDiploms(token, { from: admin, gas: 400000 })


        await instance.giveDiploms(myAccount, token, { from: myAccount, gas: 400000 })

        return res.json(
            {
                ok: true,
                name: name,
                address: myAccount,
                token: token
            }
        )
    } catch (error) {
        return res.json({
            ok: false,
            error: error.message
        })
    }

})

router.post('/accaunt', async (req, res) => {
    const myAccount = req.session.userToken

    try {
        const [admin] = await web3.eth.getAccounts()

        const instance = await currentContract.deployed()

        await instance.ballToAdmin(100000, { from: admin, gas: 400000 })

        await instance.giveBall(myAccount, { from: myAccount, gas: 400000 })

        const balance = await instance.balanceOf.call(myAccount)

        return res.json({
            ok: true,
            address: myAccount,
            balance
        })
    } catch (error) {
        return res.json({
            ok: false,
            error: error.message
        })
    }
})


/*
contract.deployed().then(function(instance){
    return instance.ballToAdmin(100000, {from: myAccount, gas:400000});
}).then(function(result){
    console.log('Админу перечисленно '+ contract_argument + ' баллов');
}, function(error){
    console.log(error);
})

const balanceOfjs = contract.deployed().then(function(instance){
    return instance.balanceOf.call(address_owner);
}).then(function(result){
    console.log('Баланс контракта по адресу '+ address_owner + ' = '+ result);
}, function(error){
    console.log(error);
})

const giveBalljs = contract.deployed().then(function(instance){
    return instance.giveBall(contract_argument, {from: myAccount, gas:400000});
}).then(function(result){
    console.log('Расчет баллов для студента по адресу '+ contract_argument);
}, function(error){
    console.log(error);
})

const givetDatajs = contract.deployed().then(function(instance){
    return instance.givetData(owner, grade, {from: myAccount, gas:400000});
}).then(function(result){
    console.log('Оценки внесены в систему');
}, function(error){
    console.log(error);
})

const giveDiplomsjs = contract.deployed().then(function(instance){
    return instance.giveDiploms(owner, tokenId, {from: myAccount, gas:400000});
}).then(function(result){
    console.log('Диплом был передан по адресу' + owner);
}, function(error){
    console.log(error);
})

const ownerOfjs = contract.deployed().then(function(instance){
    return instance.ownerOf.call(contract_argument);
}).then(function(result){
    console.log('Токен '+ contract_argument + ' приналежит адресу '+ result);
}, function(error){
    console.log(error);
})

const setDiplomsjs = contract.deployed().then(function(instance){
    return instance.setDiploms(contract_argument, {from: myAccount, gas:400000});
}).then(function(result){
    console.log('Диплом внесен ');
}, function(error){
    console.log(error);
})

const totalSupplyjs = contract.deployed().then(function(instance){
    return instance.totalSupply.call();
}).then(function(result){
    console.log('Всего баллов в системе = '+ result);
}, function(error){
    console.log(error);
})

*/
module.exports = router

const  request  =  require ( 'superteste' ) ; 
const { expect }  =  require( 'chai' ) 

describe('login', () => {
    describe('POST /login', ()=> {
        it('Deve retornar 200 com 1 token em string quando usar credenciais validas', async () => {
           const resposta = await request('http://localhost:3000')
               .post('/login')
               .set('Content-Type', 'application/json')
               .send({
                   'username': 'aninha',
                   'senha': '151015'
               })

           expect(resposta.body.token).to.be.a('string');
           expect(resposta.status).to.equal(200);

})
    })
})
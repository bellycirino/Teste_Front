class RegistroForm {
  elements = {
    titleInput: () => cy.get('#title'),
    titleFeedback: () => cy.get('#titleFeedback'),
    imagemUrlInput: () => cy.get('#imageUrl'),
    imagemUrlInputFeedback: () => cy.get('#urlFeedback'),
    submitBtn: () => cy.get('#btnSubmit')
  }

  clickSumit() {
    this.elements.submitBtn().click()
  }

  typeTitle(text) {
    if(!text) return;
    this.elements.titleInput().type(text)
  }

  typeUrl(url) {
    if(!url) return;
    this.elements.titleInput().type(url)
  }
}

const registroForm = new RegistroForm();

describe('Registro de imagem', () => {
  describe('Enviar uma imagem com entradas ivalidas', () => {
    const imagem = {
      titulo: '',
      url: ''
    }
    it('Estou na pagina de cadastro de imagem', () => {
      cy.visit('/')
    })


    it('Estou na pagina de cadastro de imagens')
    it('Quando eu digito "${imagem.titulo}" no campo titulo', () => {
      registroForm.typeTitle(imagem.titulo)
    })

    it('Quando eu digito "${imagem.titulo}" no campo URL', () => {
      registroForm.typeUrl(imagem.url)
    })

    it('Eu clico no botao de envio', () => {
      registroForm.clickSumit()
    })

    it('Entao eu devo ver a mensagem "Please type a title for the imagem" abaixo do campo de titulo', () => {
      registroForm.elements.titleFeedback().should("contains.text", "Please type a title for the image")
    })
    it('E eu devo ver a mensagem "Please type a valid URL" abaixo do campo de URL da imagem', () => {
      registroForm.elements.imagemUrlInputFeedback().should("contain.text", "Please type a valid URL")
    })

    const registroForm = new RegistroForm();

    describe('Registro de imagem', () => {
    })
    describe('Enviar uma imagem com entradas validas', () => {
    })
  })
})
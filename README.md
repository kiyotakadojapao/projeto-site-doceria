# Catálogo de uma doceria

Projeto acadêmico de desenvolvimento web. Montei o site da doceria em equipe. Esta demonstração concentra a navegação entre a escolha de uma categoria e o catálogo.

![Catálogo em execução local com ilustrações de produtos](docs/catalogo.png)

[Ver a tela em 390 px](docs/celular.png)

## Como testar

Com Python 3, execute na raiz do repositório

```sh
python -B -m http.server 18642 --bind 127.0.0.1
```

Abra [a página inicial](http://127.0.0.1:18642/). Selecione uma categoria e depois clique em **Todos** para voltar aos 12 itens. O navegador deve exibir quatro bolos, quatro copos, dois doces ou dois caseirinhos conforme a seleção.

## Da página inicial ao catálogo

Os botões em `index.html` salvam a categoria no sessionStorage. Ao carregar `produtos.html`, o script recupera essa escolha uma vez e atualiza a grade. A URL também aceita `?categoria=doces`. Os estilos estão em `css/style.css` e os dados em `js/script.js`.

A revisão corrigiu a inicialização duplicada e a perda da categoria selecionada. Os quatro atalhos foram testados no Brave em 390 e 1230 px. As imagens são ilustrações criadas para a demonstração. Preços e avaliações são ilustrativos. Esta edição não recebe pedidos e omite as fotos, os dados de contato e os depoimentos da loja.

## Créditos

[Gusthavo Breno](https://github.com/kiyotakadojapao) e [Daniel Melo](https://github.com/dannielms26). Adaptação do [projeto original de Daniel](https://github.com/dannielms26/projeto-site-doceria/tree/7842a61b746f6b8e1e1b71f12ade5750944962e7). [Licença MIT](LICENSE).

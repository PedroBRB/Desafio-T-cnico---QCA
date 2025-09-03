import { DataSource } from 'typeorm';
import { Category } from '../common/modules/categories/entities/category.entity';
import { Product } from '../common/modules/products/entities/product.entity';
import { Stock } from '../common/modules/stock/entities/stock.entity';

export async function seedInitialData(dataSource: DataSource) {
  const categoryRepository = dataSource.getRepository(Category);
  const productRepository = dataSource.getRepository(Product);
  const stockRepository = dataSource.getRepository(Stock);

  // Verificar se já existem dados
  const existingCategories = await categoryRepository.count();
  if (existingCategories > 0) {
    console.log('Dados já existem, pulando seed...');
    return;
  }

  // Criar categorias
  const categories = await categoryRepository.save([
    {
      name: 'Eletrônicos',
      description: 'Produtos eletrônicos diversos',
    },
    {
      name: 'Roupas',
      description: 'Vestuário em geral',
    },
    {
      name: 'Casa e Jardim',
      description: 'Produtos para casa e jardim',
    },
  ]);

  console.log('Categorias criadas:', categories.length);

  // Criar produtos de exemplo
  const products: Product[] = []; // Adicionado o tipo para o array
  for (const category of categories) {
    // Usando for...of para melhor legibilidade
    const product = await productRepository.save({
      sku: `PROD-${Math.random().toString(36).substring(2, 7).toUpperCase()}`, // SKU mais aleatório
      name: `Produto ${category.name}`,
      description: `Descrição do produto da categoria ${category.name}`,
      price: Math.floor(Math.random() * 500) + 50,
      category: category,
    });

    // Criar estoque
    await stockRepository.save({
      product: product,
      quantity: Math.floor(Math.random() * 100), // Quantidade inicial aleatória
      minimumStock: 10,
    });

    products.push(product);
  }

  console.log('Produtos criados:', products.length);
  console.log('Seed concluído com sucesso!');
}

<template>
  <div class="products-container">
    <h2>Lista de Productos</h2>

    <button @click="generatePDF" class="generate-pdf">Generar PDF</button>

    <ul>
      <li v-for="product in products" :key="product.id">
        {{ product.name }}
        <button @click="confirmEdit(product)">Editar</button>
        <button @click="confirmDelete(product)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script>
import productApi from "../api/productApi"; 
import Swal from "sweetalert2";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default {
  name: "Products",
  data() {
    return {
      products: []
    };
  },
  mounted() {
    this.loadProducts();
  },
  methods: {
    async loadProducts() {
      try {
        const res = await productApi.get("/api/products");
        this.products = res.data;
      } catch (err) {
        Swal.fire("Error", "No se pudieron cargar los productos", "error");
      }
    },
    confirmDelete(product) {
      Swal.fire({
        title: `¿Eliminar "${product.name}"?`,
        text: "Esta acción no se puede deshacer",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
      }).then((result) => {
        if (result.isConfirmed) this.deleteProduct(product.id);
      });
    },
    async deleteProduct(productId) {
      try {
        await productApi.delete(`/api/products/${productId}`);
        Swal.fire("Eliminado", "Producto eliminado correctamente", "success");
        this.loadProducts();
      } catch (err) {
        Swal.fire("Error", "No se pudo eliminar el producto", "error");
      }
    },
    confirmEdit(product) {
      Swal.fire({
        title: `¿Editar "${product.name}"?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, editar",
        cancelButtonText: "Cancelar",
      }).then((result) => {
        if (result.isConfirmed) this.editProduct(product);
      });
    },
    editProduct(product) {
      this.$router.push({ name: "EditProduct", params: { id: product.id } });
    },
    async generatePDF() {
      try {
        const element = this.$el.querySelector(".products-container");
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("productos.pdf");
      } catch (error) {
        console.error("Error al generar PDF:", error);
      }
    }
  }
};
</script>

<style scoped>
.products-container {
  padding: 20px;
  font-family: Arial, sans-serif;
}
button {
  margin-left: 10px;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}
button.generate-pdf {
  background-color: #4caf50;
  color: #fff;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 15px;
}
button.generate-pdf:hover {
  background-color: #45a049;
}
</style>

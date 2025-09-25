<template>
    <div class="modal-overlay" v-if="show" @click.self="closeModal">
        <div class="modal-content">
            <div class="modal-header">
                <h3>Chỉnh sửa sản phẩm Flash Sale</h3>
                <button class="close-btn" @click="closeModal">&times;</button>
            </div>
            <div class="modal-body" v-if="product">
                <div class="product-info-section">
                    <img :src="product.product.image" :alt="product.product.name" class="product-image" />
                    <div class="product-details">
                        <h4>{{ product.product.name }}</h4>
                        <div class="d-flex flex-column gap-1 mt-1">
                            <span class="price">Giá gốc: {{ formatPrice(product.product.price) }}</span>
                            <span class="quantity">Số lượng tồn: {{ product.product.quantity }}</span>
                        </div>
                    </div>
                </div>
                <div class="form-section">
                    <div class="form-group">
                        <label for="salePrice">Giá Sale:</label>
                        <input type="number" v-model.number="salePrice" class="form-control" :min="1"
                            :max="product.product.price" />
                    </div>
                    <div class="form-group">
                        <label for="quantity">Số lượng:</label>
                        <input type="number" v-model.number="quantity" class="form-control" :min="1" />
                    </div>
                </div>
                <div class="button-group">
                    <button class="btn-cancel" @click="closeModal">Hủy</button>
                    <button class="btn-save" @click="saveChanges"
                        :disabled="!salePrice || !quantity || salePrice > product.product.price || salePrice <= 0">
                        Lưu thay đổi
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
    show: {
        type: Boolean,
        required: true
    },
    product: {
        type: Object,
        default: null
    }
});

const emit = defineEmits(['close', 'save']);

const salePrice = ref(null);
const quantity = ref(null);

// Quan sát prop product để cập nhật giá trị form khi nó thay đổi
watch(() => props.product, (newProduct) => {
    console.log('Editing product:', newProduct);
    console.log('Product:', props.product);


    if (newProduct) {
        salePrice.value = newProduct.sale_price;
        quantity.value = newProduct.stock;
    }
}, { immediate: true });

const saveChanges = () => {
    if (props.product) {
        emit('save', {
            id: props.product.id,
            salePrice: salePrice.value,
            quantity: quantity.value
        });
        closeModal();
    }
};

const closeModal = () => {
    emit('close');
};

const formatPrice = (price) => {
    if (price === undefined || price === null) return '';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 2000;
}

.modal-content {
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    width: 90%;
    max-width: 500px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ddd;
    padding-bottom: 10px;
    margin-bottom: 15px;
}

.modal-header h3 {
    margin: 0;
    font-size: 1.5rem;
    color: #c2185b;
    font-weight: 600;
}

.close-btn {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: #c2185b;
}

.modal-body {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.product-info-section {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 10px;
    background-color: #fce4ec;
    border-radius: 8px;
}

.product-image {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
}

.product-details {
    flex-grow: 1;
}

.product-details h4 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: bold;
}

.price {
    color: #c2185b;
    font-weight: bold;
    font-size: 1rem;
}

.form-section {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    font-size: 0.95rem;
    color: #555;
    margin-bottom: 5px;
}

.form-group input {
    padding: 8px 12px;
    border: 1px solid #f06292;
    border-radius: 5px;
    font-size: 1rem;
}

.button-group {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    margin-top: 10px;
}

.btn-save,
.btn-cancel {
    padding: 10px 20px;
    border-radius: 20px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-save {
    background-color: #c2185b;
    color: white;
    border: none;
}

.btn-save:hover {
    background-color: #a1154c;
}

.btn-save:disabled {
    background-color: #ddd;
    cursor: not-allowed;
}

.btn-cancel {
    background-color: #eee;
    color: #555;
    border: 1px solid #ccc;
}

.btn-cancel:hover {
    background-color: #ddd;
}
</style>

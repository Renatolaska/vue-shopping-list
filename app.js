const { createApp } = Vue;

const ShoppingListItem = {
  props: ['item'],
  template: `
    <li>{{ item.name }}</li>
  `
};

const app = createApp({
  components: {
    ShoppingListItem
  },
  data() {
    return {
      newItem: '',
      items: []
    };
  },
  computed: {
    itemCount() {
      return this.items.length;
    }
  },
  methods: {
    addItem() {
      if (this.newItem.trim()) {
        this.items.push({ name: this.newItem });
        this.newItem = '';
      }
    }
  },
  template: `
    <div>
      <h1>Shopping List ({{ itemCount }} items)</h1>
      <input v-model="newItem" placeholder="Add item" />
      <button @click="addItem">Add</button>
      <ul>
        <shopping-list-item 
          v-for="(item, index) in items" 
          :key="index" 
          :item="item"
        ></shopping-list-item>
      </ul>
    </div>
  `
});

app.mount('#app');


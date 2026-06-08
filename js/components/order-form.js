Vue.component('order-form',{

    props:[
        'upbjjList',
        'kategoriList'
    ],

    data(){

        return{

            form:{
                kode:'',
                judul:'',
                kategori:'',
                upbjj:'',
                lokasiRak:'',
                harga:0,
                qty:0,
                safety:0,
                catatanHTML:''
            }
        }
    },

    methods:{

        simpan(){

            if(!this.form.kode ||
               !this.form.judul){

                alert('Data wajib diisi')
                return
            }

            this.$emit(
                'simpan',
                {...this.form}
            )
        }
    },

    template:'#tpl-order-form'
})

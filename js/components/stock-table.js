Vue.component('ba-stock-table',{

    props:[
        'stok',
        'upbjjList',
        'kategoriList'
    ],

    data(){

        return{

            filterUpbjj:'',
            filterKategori:'',
            sortBy:'',

            warningOnly:false,

            showModal:false,
            deleteKode:null
        }
    },

    computed:{

        filteredData(){

            let data = [...this.stok]

            if(this.filterUpbjj){

                data = data.filter(item =>
                    item.upbjj === this.filterUpbjj
                )
            }

            if(this.filterKategori){

                data = data.filter(item =>
                    item.kategori === this.filterKategori
                )
            }

            if(this.warningOnly){

                data = data.filter(item =>
                    item.qty < item.safety
                )
            }

            if(this.sortBy === 'judul'){
                    data.sort((a, b) => a.judul.localeCompare(b.judul));
            }

            if(this.sortBy === 'harga'){

                data.sort((a,b)=>
                    a.harga - b.harga
                )
            }

            return data
        }
    },

    watch:{

        filterUpbjj(value){
            console.log(value)
        },

        sortBy(value){
            console.log(value)
        }
    },

    methods:{

        rupiah(value){

            return 'Rp ' +
                value.toLocaleString('id-ID')
        },

        resetFilter(){

            this.filterUpbjj=''
            this.filterKategori=''
            this.sortBy=''
            this.warningOnly=false
        },

        konfirmasiHapus(kode){
            this.showModal = true
            this.deleteKode = kode        
        },
        hapus(){
            this.$emit('hapus', this.deleteKode)
            this.showModal = false
    }
    },

    template:'#tpl-stock-table'
})

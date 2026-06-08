Vue.component('do-tracking',{

    props:[
        'tracking',
        'paket',
        'pengirimanList'
    ],

    data(){

        return{

            keyword:'',

            form:{
                nim:'',
                nama:'',
                ekspedisi:'',
                paket:'',
                tanggalKirim:'',
                total:0
            }
        }
    },

    computed:{
        hasilTracking(){
            
            if(!this.keyword.trim()){
                return this.tracking; 
            }
            
            const query = this.keyword.trim().toLowerCase();
            
            return this.tracking.filter(item => {
                const key = Object.keys(item)[0];
                const data = item[key];
                const cocokNoDO = key.toLowerCase().includes(query);
                const cocokNIM = data.nim && data.nim.toLowerCase().includes(query);

                return cocokNoDO || cocokNIM;
            });
        },
        detailPaket(){
            return this.paket.find(item => item.kode === this.form.paket)
        }
        },

    watch:{

        'form.paket'(value){

            const paket =
                this.paket.find(item =>
                    item.kode === value
                )

            if(paket){
                this.form.total = paket.harga
            }
        }
    },

    methods:{

        rupiah(value){

            return 'Rp ' +
                value.toLocaleString('id-ID')
        },

        generateDO(){

            const nomor =
                this.tracking.length + 1

            return 'DO2025-' +
                String(nomor).padStart(3,'0')
        },

        tambahDO(){

            const nomor =
                this.generateDO()

            this.tracking.push({

                [nomor]:{

                    nim:this.form.nim,
                    nama:this.form.nama,

                    status:'Diproses',

                    ekspedisi:this.form.ekspedisi,

                    tanggalKirim:
                        this.form.tanggalKirim,

                    paket:this.form.paket,

                    total:this.form.total,

                    perjalanan:[]
                }
            })
        },

        resetSearch(){

            this.keyword=''
        }
    },

    template:'#tpl-do-tracking'
})


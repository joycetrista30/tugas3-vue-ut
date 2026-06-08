async function loadTemplate(file){

    const response = await fetch(file)

    return await response.text()
}

async function initTemplates(){

    const files = [

        'templates/stock-table.html',
        'templates/order-form.html',
        'templates/status-badge.html',
        'templates/app-modal.html',
        'templates/do-tracking.html'
    ]

    const container =
        document.getElementById('template-container')

    for(const file of files){

        container.innerHTML +=
            await loadTemplate(file)
    }
}

async function startApp(){

    await initTemplates()

    new Vue({

        el:'#app',

        data:{
            tab:'stok',

            stok:[],
            tracking:[],
            paket:[],

            upbjjList:[],
            kategoriList:[],
            pengirimanList:[]
        },

        async created(){

            const data =
                await ApiService.getData()

            this.stok = data.stok
            this.tracking = data.tracking
            this.paket = data.paket

            this.upbjjList = data.upbjjList
            this.kategoriList = data.kategoriList
            this.pengirimanList =
                data.pengirimanList
        },

        methods:{

            tambahData(item){
                this.stok.push(item)
            },

            hapusData(kode){
                const i = this.stok.findIndex(item => item.kode === kode)
                if(i !== -1) this.stok.splice(i, 1)
            }
        }
    })
}

startApp()

Vue.component('status-badge',{

    props:[
        'qty',
        'safety'
    ],

    computed:{

        status(){

            if(this.qty === 0){
                return 'Kosong'
            }

            if(this.qty < this.safety){
                return 'Menipis'
            }

            return 'Aman'
        },

        warna(){

            if(this.qty === 0){
                return 'kosong'
            }

            if(this.qty < this.safety){
                return 'menipis'
            }

            return 'aman'
        }
    },

    template:'#tpl-status-badge'
})

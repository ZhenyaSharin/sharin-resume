<template>
    <div class="row mainrow__exp_item">
        <div class="row">
            <div class="col-md-12 mainrow__exp__company">
                {{ data.title }}
            </div>
        </div>
        <div v-for="item in data.positions">
        	<div class="row">
	            <div class="col-md-12 font-bold mainrow__exp__position">
	                {{ item.title }}
	            </div>
	        </div>
	        <div class="row">
	            <div class="col-md-12 font-bold greytxt mainrow__exp__dates">
	                {{ item.period }}
	            </div>
	        </div>
	        <div class="row">
	            <div class="col-md-12 mainrow__exp__desc">
	            	{{ item.description }}
	            </div>
	        </div>	
        </div>
        <div class="row">
            <div class="col-12">
                <hr/>
            </div>
        </div>
    </div>
</template>
<script>
    export default {
    	props: {
    		data: Object,
    	}
    }
</script>
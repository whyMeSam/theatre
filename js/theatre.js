const GENERAL_ADMISSION_TICKET_COST = 20;
const CHILD_AND_ADULT_TICKET_COST = 10;
const MATINEE_DISCOUNT = 3;

            function buyTicket(){
                const age = prompt('what is your age?');
                let cost =getBaseTicketCost(age);
                
                const isMatinee = prompt('Are you attending matinee show?');
                let isMatineeCase = isMatinee.toLowerCase();
                cost = applyMatineeDiscount(cost, isMatineeCase);
                
                alert("Your ticket will cost: $" + cost);
            }
            function getBaseTicketCost(age){
                if(age <= 12 || age >= 65){
                    return CHILD_AND_ADULT_TICKET_COST;
                }
                return GENERAL_ADMISSION_TICKET_COST;
            }
            function applyMatineeDiscount(cost, isMatinee){
                if(isMatinee === 'yes' || isMatinee === 'y'){
                    cost-=MATINEE_DISCOUNT;
                }
                return cost
            }